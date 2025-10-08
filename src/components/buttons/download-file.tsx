import { Download } from 'lucide-react'
import TooltipComponent from '../tooltip'

const DownloadFile = ({ link }: { link: string }) => {
  return (
    <TooltipComponent content="Download">
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer "
        download
        className="bg-yellow-50"
      >
        <Download className="h-3.5 w-3.5   " />
      </a>
    </TooltipComponent>
  )
}

export default DownloadFile
