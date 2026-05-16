import { useState, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/language-context";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, Copy, Share2, Heart } from "lucide-react";

const STORAGE_KEY = "daleel-my-duas";

interface MyDua {
  id: string;
  title: string;
  arabic: string;
  translation: string;
  note: string;
  createdAt: string;
}

function loadDuas(): MyDua[] {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; }
}
function saveDuas(d: MyDua[]) { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); }

const EMPTY_FORM = { title: "", arabic: "", translation: "", note: "" };

export default function MyDuasPage() {
  const { language } = useLanguage();
  const isRTL = language === "ar";
  const { toast } = useToast();

  const [duas, setDuas] = useState<MyDua[]>(loadDuas);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const openAdd = () => { setForm(EMPTY_FORM); setEditId(null); setSheetOpen(true); };
  const openEdit = (dua: MyDua) => {
    setForm({ title: dua.title, arabic: dua.arabic, translation: dua.translation, note: dua.note });
    setEditId(dua.id);
    setSheetOpen(true);
  };

  const handleSave = () => {
    if (!form.title.trim() && !form.arabic.trim()) return;
    let updated: MyDua[];
    if (editId) {
      updated = duas.map((d) =>
        d.id === editId ? { ...d, ...form } : d
      );
    } else {
      updated = [
        { id: Date.now().toString(), ...form, createdAt: new Date().toISOString() },
        ...duas,
      ];
    }
    setDuas(updated);
    saveDuas(updated);
    setSheetOpen(false);
    toast({ description: isRTL ? (editId ? "تم التحديث" : "تمت الإضافة") : (editId ? "Updated" : "Added") });
  };

  const handleDelete = (id: string) => {
    const updated = duas.filter((d) => d.id !== id);
    setDuas(updated);
    saveDuas(updated);
    toast({ description: isRTL ? "تم الحذف" : "Deleted" });
  };

  const handleCopy = async (dua: MyDua) => {
    const text = [dua.arabic, dua.translation, dua.note].filter(Boolean).join("\n\n");
    await navigator.clipboard.writeText(text);
    toast({ description: isRTL ? "تم النسخ" : "Copied" });
  };

  const handleShare = async (dua: MyDua) => {
    const text = [dua.title, dua.arabic, dua.translation].filter(Boolean).join("\n\n");
    if (navigator.share) {
      await navigator.share({ title: dua.title || "دعاء", text });
    } else {
      await navigator.clipboard.writeText(text);
      toast({ description: isRTL ? "تم النسخ" : "Copied" });
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            <div>
              <h1 className="text-base font-bold">{isRTL ? "أدعيتي الشخصية" : "My Duas"}</h1>
              <p className="text-xs text-muted-foreground">{duas.length} {isRTL ? "دعاء" : "duas"}</p>
            </div>
          </div>
          <Button size="sm" className="gap-1.5" onClick={openAdd} data-testid="button-add-dua">
            <Plus className="w-4 h-4" />
            {isRTL ? "إضافة" : "Add"}
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="max-w-2xl mx-auto px-4 py-4">
          {duas.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
              <Heart className="w-12 h-12 text-primary/20" />
              <div>
                <p className="font-medium text-muted-foreground">
                  {isRTL ? "لا توجد أدعية بعد" : "No duas yet"}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {isRTL ? "احفظ أدعيتك المفضلة هنا" : "Save your favorite duas here"}
                </p>
              </div>
              <Button onClick={openAdd} className="gap-2" data-testid="button-add-first-dua">
                <Plus className="w-4 h-4" />
                {isRTL ? "أضف دعاءك الأول" : "Add Your First Dua"}
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {duas.map((dua) => (
                <div key={dua.id} className="rounded-xl border bg-card p-4 space-y-3 shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    {dua.title && (
                      <h3 className="font-semibold text-sm">{dua.title}</h3>
                    )}
                    <div className="flex gap-1 shrink-0 ml-auto">
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleCopy(dua)}>
                        <Copy className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleShare(dua)}>
                        <Share2 className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => openEdit(dua)} data-testid={`button-edit-${dua.id}`}>
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" onClick={() => handleDelete(dua.id)} data-testid={`button-delete-${dua.id}`}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                  {dua.arabic && (
                    <p
                      className="text-xl leading-loose text-right"
                      style={{ fontFamily: "'Scheherazade New','Amiri',serif", lineHeight: "2" }}
                      dir="rtl"
                    >
                      {dua.arabic}
                    </p>
                  )}
                  {dua.translation && (
                    <p className="text-sm text-muted-foreground leading-relaxed border-t pt-2" dir="ltr">
                      {dua.translation}
                    </p>
                  )}
                  {dua.note && (
                    <p className="text-xs text-muted-foreground italic">{dua.note}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </ScrollArea>

      <Sheet open={sheetOpen} onOpenChange={(o) => !o && setSheetOpen(false)}>
        <SheetContent side="bottom" className="max-h-[90vh] p-0">
          <SheetHeader className="px-4 pt-4 pb-2 border-b">
            <SheetTitle>{isRTL ? (editId ? "تعديل الدعاء" : "إضافة دعاء") : (editId ? "Edit Dua" : "Add Dua")}</SheetTitle>
          </SheetHeader>
          <ScrollArea className="h-[calc(90vh-65px)]">
            <div className="px-4 py-4 space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">{isRTL ? "العنوان (اختياري)" : "Title (optional)"}</label>
                <Input
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder={isRTL ? "مثل: دعاء الاستخارة" : "e.g. Dua for guidance"}
                  data-testid="input-dua-title"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">{isRTL ? "النص العربي" : "Arabic Text"}</label>
                <Textarea
                  value={form.arabic}
                  onChange={(e) => setForm((f) => ({ ...f, arabic: e.target.value }))}
                  placeholder={isRTL ? "اكتب الدعاء بالعربية..." : "Write the dua in Arabic..."}
                  className="min-h-[100px] text-right font-arabic text-lg"
                  dir="rtl"
                  data-testid="textarea-dua-arabic"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">{isRTL ? "الترجمة / المعنى" : "Translation / Meaning"}</label>
                <Textarea
                  value={form.translation}
                  onChange={(e) => setForm((f) => ({ ...f, translation: e.target.value }))}
                  placeholder={isRTL ? "الترجمة أو المعنى..." : "Translation or meaning..."}
                  className="min-h-[80px]"
                  data-testid="textarea-dua-translation"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">{isRTL ? "ملاحظة (اختياري)" : "Note (optional)"}</label>
                <Input
                  value={form.note}
                  onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
                  placeholder={isRTL ? "مثل: بعد الصلاة" : "e.g. After prayer, from Bukhari"}
                  data-testid="input-dua-note"
                />
              </div>
              <Button
                className="w-full"
                onClick={handleSave}
                disabled={!form.title.trim() && !form.arabic.trim()}
                data-testid="button-save-dua"
              >
                {isRTL ? "حفظ" : "Save"}
              </Button>
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </div>
  );
}
