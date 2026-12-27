import { useMutation } from '@tanstack/react-query'
import { Download } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/button'
import { downloadFile } from '@/shared/api'

const ERROR_TOAST = 'export-error'

type Props = { separationId: string; volumes: Record<string, number> }

export function DownloadMixButton({ separationId, volumes }: Props) {
  const download = useMutation({
    mutationFn: () => {
      const query = new URLSearchParams(
        Object.entries(volumes).map(([type, volume]) => [type, String(volume)]),
      )
      return downloadFile(`/separations/${separationId}/mix?${query}`)
    },
    // Um erro da tentativa anterior não pode ficar ao lado do novo aviso.
    onMutate: () => toast.dismiss(ERROR_TOAST),
    onSuccess: () => toast.success('Mix pronto', { description: 'O download começou.' }),
    onError: (error) =>
      toast.error('Não foi possível exportar', {
        id: ERROR_TOAST,
        description: error.message,
        // Fica até a pessoa fechar, para dar tempo de tentar de novo.
        duration: Infinity,
        action: { label: 'Tentar de novo', onClick: () => download.mutate() },
      }),
  })
  const isSilent = Object.values(volumes).every((volume) => volume === 0)
  const label = download.isPending ? 'Preparando…' : 'Exportar'

  return (
    <>
      <Button
        variant="quiet"
        aria-label={label}
        tooltip="Baixar com os volumes atuais"
        disabledReason={isSilent ? 'Deixe pelo menos uma faixa com som' : undefined}
        isLoading={download.isPending}
        onClick={() => download.mutate()}
      >
        <Download size={20} aria-hidden="true" />
        <span className="transport-label">{label}</span>
      </Button>
    </>
  )
}
