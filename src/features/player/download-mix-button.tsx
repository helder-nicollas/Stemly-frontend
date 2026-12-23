import { useMutation } from '@tanstack/react-query'
import { Download, LoaderCircle } from 'lucide-react'
import { Button } from '../../components/button/button'
import { Message } from '../../components/message/message'
import { downloadFile } from '../../shared/api'

type Props = { separationId: string; volumes: Record<string, number> }

export function DownloadMixButton({ separationId, volumes }: Props) {
  const download = useMutation({
    mutationFn: () => {
      const query = new URLSearchParams(
        Object.entries(volumes).map(([type, volume]) => [type, String(volume)]),
      )
      return downloadFile(`/separations/${separationId}/mix?${query}`)
    },
  })
  const isSilent = Object.values(volumes).every((volume) => volume === 0)
  const label = download.isPending ? 'Preparando…' : 'Baixar mixagem'

  return (
    <>
      <Button
        variant="quiet"
        aria-label={label}
        title={isSilent ? 'Deixe pelo menos uma faixa com som' : 'Baixar com os volumes atuais'}
        disabled={isSilent || download.isPending}
        onClick={() => download.mutate()}
      >
        {download.isPending ? (
          <LoaderCircle className="spin" size={20} aria-hidden="true" />
        ) : (
          <Download size={20} aria-hidden="true" />
        )}
        <span className="download-mix-label">{label}</span>
      </Button>
      {download.error && <Message>{download.error.message}</Message>}
    </>
  )
}
