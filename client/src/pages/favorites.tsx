import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useLanguage } from "@/components/language-context";
import { Heart, Trash2, Edit, BookOpen, Save } from "lucide-react";
import { Link } from "wouter";
import type { Favorite } from "@shared/schema";

export default function FavoritesPage() {
  const { t } = useLanguage();
  const [editingNote, setEditingNote] = useState<{ id: number; note: string } | null>(null);

  const { data: favorites, isLoading } = useQuery<Favorite[]>({
    queryKey: ["/api/favorites"],
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => apiRequest("DELETE", `/api/favorites/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/favorites"] }),
  });

  const updateNoteMutation = useMutation({
    mutationFn: ({ id, note }: { id: number; note: string }) => 
      apiRequest("PATCH", `/api/favorites/${id}`, { note }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/favorites"] });
      setEditingNote(null);
    },
  });

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="border-b bg-background p-4">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <Heart className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-semibold">{t("favorites")}</h1>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="max-w-4xl mx-auto p-4">
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-32 rounded-lg" />
              ))}
            </div>
          ) : !favorites?.length ? (
            <div className="text-center py-12 text-muted-foreground">
              <Heart className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>{t("noResults")}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {favorites.map((favorite) => (
                <Card key={favorite.id} className="p-4" data-testid={`favorite-${favorite.id}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="w-4 h-4 text-primary" />
                        <Badge variant="secondary">{favorite.type}</Badge>
                        <span className="text-sm text-muted-foreground">{favorite.reference}</span>
                      </div>
                      
                      {favorite.textArabic && (
                        <p className="font-arabic text-lg leading-loose text-right mb-2" dir="rtl">
                          {favorite.textArabic}
                        </p>
                      )}
                      
                      {favorite.textEnglish && (
                        <p className="text-sm text-muted-foreground">
                          {favorite.textEnglish}
                        </p>
                      )}
                      
                      {favorite.note && (
                        <div className="mt-3 p-2 bg-muted rounded text-sm">
                          <span className="font-medium">{t("note")}:</span> {favorite.note}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      {favorite.type === "quran" && favorite.reference && (
                        <Link href={`/quran/${favorite.reference.split(':')[0]}`}>
                          <Button variant="outline" size="icon" data-testid="button-open-favorite">
                            <BookOpen className="w-4 h-4" />
                          </Button>
                        </Link>
                      )}
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => setEditingNote({ id: favorite.id, note: favorite.note || "" })}
                            data-testid="button-edit-note"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>{t("addNote")}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <Input
                              value={editingNote?.note || ""}
                              onChange={(e) => setEditingNote(prev => prev ? { ...prev, note: e.target.value } : null)}
                              placeholder={t("note")}
                              data-testid="input-note"
                            />
                            <Button
                              onClick={() => editingNote && updateNoteMutation.mutate(editingNote)}
                              disabled={updateNoteMutation.isPending}
                              data-testid="button-save-note"
                            >
                              <Save className="w-4 h-4 mr-2" />
                              {t("saveNote")}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => deleteMutation.mutate(favorite.id)}
                        disabled={deleteMutation.isPending}
                        className="text-destructive hover:text-destructive"
                        data-testid="button-delete-favorite"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
