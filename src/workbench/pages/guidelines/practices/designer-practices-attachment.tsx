import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import {
  Attachment,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentMedia
} from '@/components/ui/attachment'
import { Button } from '@/components/ui/button'
import { FileIcon } from '@phosphor-icons/react/dist/icons/File'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  attachment: {
    Behavior: [
      {
        recommended: (
          <div className='w-full max-w-md space-y-1.5'>
            <Attachment size='default' state='error'>
              <AttachmentMedia>
                <FileIcon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>activity_log.csv</AttachmentTitle>
                <AttachmentDescription>Upload failed: checksum mismatch</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <Button size='default' variant='outline'>
                  Retry
                </Button>
              </AttachmentActions>
            </Attachment>
          </div>
        ),
        discouraged: (
          <div className='w-full max-w-md space-y-1.5'>
            <Attachment size='default' state='error'>
              <AttachmentMedia>
                <FileIcon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>activity_log.csv</AttachmentTitle>
                <AttachmentDescription>Error</AttachmentDescription>
              </AttachmentContent>
            </Attachment>
          </div>
        )
      }
    ]
  }
}
