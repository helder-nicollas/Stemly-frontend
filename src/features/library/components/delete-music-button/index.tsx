import { Trash2 } from 'lucide-react'
import { Button } from '../../../../components/button/button'
import { ConfirmDialog } from '../../../../components/confirm-dialog/confirm-dialog'
import { useDeleteMusic } from '../../hooks/use-musics'
import type { MusicSummary } from '../../utils/schemas'

export function DeleteMusicButton({ music }: { music: MusicSummary }) {
  const deleteMusic = useDeleteMusic()
  const isProcessing = music.status === 'processing'

  return (
    <ConfirmDialog
      trigger={
        <Button
          variant="icon-danger"
          aria-label={`Apagar ${music.title}`}
          tooltip="Apagar"
          disabledReason={isProcessing ? 'Espere a separação terminar para apagar' : undefined}
        >
          <Trash2 size={20} aria-hidden="true" />
        </Button>
      }
      title="Apagar esta música?"
      confirmLabel={deleteMusic.isPending ? 'Apagando…' : 'Apagar'}
      isPending={deleteMusic.isPending}
      error={deleteMusic.error?.message}
      onConfirm={() => deleteMusic.mutate(music.id)}
      onOpenChange={() => deleteMusic.reset()}
    >
      “{music.title}” e as faixas separadas serão apagadas. Não dá para desfazer.
    </ConfirmDialog>
  )
}
