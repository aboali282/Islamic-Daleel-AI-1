import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useLanguage } from "@/components/language-context";
import { useFavorites, type FavoriteItem } from "@/components/favorites-context";
import { Star, Trash2, Edit, BookOpen, MessageSquare, Save, Quote, Wind, Share2, Copy, Check } from "lucide-react";
import { Link } from "wouter";

export default function FavoritesPage() {
  const { t, language } = useLanguage();
  const { favorites, removeFavorite, updateNote } = useFavorites();
  const [editingNote, setEditingNote] = useState<{ id: string; note: string } | null>(null);
  const [activeTab, setActiveTab] = useState("all");
  const [copied, setCopied] = useState(false);

  const filteredFavorites = activeTab === "all"
    ? favorites
    : favorites.filter(f => f.type === activeTab);

  const quranCount = favorites.filter(f => f.type === "quran").length;
  const hadithCount = favorites.filter(f => f.type === "hadith").length;
  const chatCount = favorites.filter(f => f.type === "chat").length;
  const adhkarCount = favorites.filter(f => f.type === "adhkar").length;

  const handleSaveNote = () => {
    if (editingNote) {
      updateNote(editingNote.id, editingNote.note);
      setEditingNote(null);
    }
  };

  const handleExport = async () => {
    const text = filteredFavorites
      .map(f => {
        const lines: string[] = [];
        if (f.textArabic) lines.push(f.textArabic);
        if (f.textEnglish) lines.push(f.textEnglish);
        if (f.reference) lines.push(`— ${f.reference}`);
        if (f.note) lines.push(`📝 ${f.note}`);
        return lines.join("\n");
      })
      .join("\n\n─────────────\n\n");
    try {
      if (navigator.share) {
        await navigator.share({ text, title: "Daleel Favorites" });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {}
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "quran": return <BookOpen className="w-4 h-4 text-primary" />;
      case "hadith": return <Quote className="w-4 h-4 text-amber-600" />;
      case "chat": return <MessageSquare className="w-4 h-4 text-blue-600" />;
      case "adhkar": return <Wind className="w-4 h-4 text-emerald-600" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "quran": return t("quran");
      case "hadith": return t("hadith");
      case "chat": return t("chatAnswer");
      case "adhkar": return language === "ar" ? "أذكار" : "Adhkar";
      default: return type;
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="border-b bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
            <h1 className="text-xl font-semibold">{t("favorites")}</h1>
            <Badge variant="secondary">{favorites.length}</Badge>
            <div className="ml-auto">
              {filteredFavorites.length > 0 && (
                <Button variant="outline" size="sm" onClick={handleExport} className="gap-1.5" data-testid="button-export-favorites">
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span className="text-xs">{copied ? (language === "ar" ? "تم النسخ" : "Copied!") : (language === "ar" ? "تصدير" : "Export")}</span>
                </Button>
              )}
            </div>
          </div>
          
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all" data-testid="tab-all" className="text-xs">
                {t("all")} ({favorites.length})
              </TabsTrigger>
              <TabsTrigger value="quran" data-testid="tab-quran" className="text-xs">
                {t("quran")} ({quranCount})
              </TabsTrigger>
              <TabsTrigger value="hadith" data-testid="tab-hadith" className="text-xs">
                {t("hadith")} ({hadithCount})
              </TabsTrigger>
              <TabsTrigger value="chat" data-testid="tab-chat" className="text-xs">
                {t("chat")} ({chatCount})
              </TabsTrigger>
              <TabsTrigger value="adhkar" data-testid="tab-adhkar" className="text-xs">
                {language === "ar" ? "أذكار" : "Adhkar"} ({adhkarCount})
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="max-w-4xl mx-auto p-4">
          {filteredFavorites.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Star className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>{t("noFavorites")}</p>
              <p className="text-sm mt-2">{t("noFavoritesHint")}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFavorites.map((favorite) => (
                <FavoriteCard
                  key={favorite.id}
                  favorite={favorite}
                  onDelete={() => removeFavorite(favorite.id)}
                  onEditNote={() => setEditingNote({ id: favorite.id, note: favorite.note || "" })}
                  getTypeIcon={getTypeIcon}
                  getTypeLabel={getTypeLabel}
                  t={t}
                />
              ))}
            </div>
          )}
        </div>
      </ScrollArea>

      <Dialog open={!!editingNote} onOpenChange={(open) => !open && setEditingNote(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("addNote")}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              value={editingNote?.note || ""}
              onChange={(e) => setEditingNote(prev => prev ? { ...prev, note: e.target.value } : null)}
              placeholder={t("noteHint")}
              data-testid="input-note"
            />
            <Button onClick={handleSaveNote} data-testid="button-save-note">
              <Save className="w-4 h-4 mr-2" />
              {t("saveNote")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function FavoriteCard({ 
  favorite, 
  onDelete, 
  onEditNote, 
  getTypeIcon, 
  getTypeLabel,
  t 
}: { 
  favorite: FavoriteItem;
  onDelete: () => void;
  onEditNote: () => void;
  getTypeIcon: (type: string) => JSX.Element;
  getTypeLabel: (type: string) => string;
  t: (key: string) => string;
}) {
  return (
    <Card className="p-4" data-testid={`favorite-${favorite.id}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            {getTypeIcon(favorite.type)}
            <Badge variant="secondary">{getTypeLabel(favorite.type)}</Badge>
            <span className="text-sm text-muted-foreground">{favorite.reference}</span>
          </div>
          
          {favorite.textArabic && (
            <p className="font-arabic text-lg leading-loose text-right mb-2" dir="rtl">
              {favorite.textArabic}
            </p>
          )}
          
          {favorite.textEnglish && (
            <p className="text-sm text-muted-foreground line-clamp-3">
              {favorite.textEnglish}
            </p>
          )}
          
          {favorite.note && (
            <div className="mt-3 p-2 bg-muted rounded text-sm">
              <span className="font-medium">{t("note")}:</span> {favorite.note}
            </div>
          )}
        </div>
        
        <div className="flex flex-col gap-2 shrink-0">
          {favorite.type === "quran" && favorite.reference && (
            <Link href={`/quran/${favorite.reference.split(':')[0]}`}>
              <Button variant="outline" size="icon" data-testid="button-open-favorite">
                <BookOpen className="w-4 h-4" />
              </Button>
            </Link>
          )}
          
          <Button 
            variant="outline" 
            size="icon"
            onClick={onEditNote}
            data-testid="button-edit-note"
          >
            <Edit className="w-4 h-4" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={onDelete}
            className="text-destructive hover:text-destructive"
            data-testid="button-delete-favorite"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
