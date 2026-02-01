"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Printer, Share2 } from "lucide-react"

interface NoticePreviewProps {
  noticeTitle: string
  recipientName: string
  recipientAddress: string
  subject: string
  sections: { id: number; title: string; content: string }[]
  noticeType: string
}

export function NoticePreview({ noticeTitle, recipientName, recipientAddress, subject, sections }: NoticePreviewProps) {
  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
  const referenceSeed = `${noticeTitle ?? ""}|${recipientName ?? ""}|${subject ?? ""}|${sections
    .map((section) => section.title)
    .join("|")}`
  const referenceNumber = ((
    referenceSeed.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0) % 9000
  ) + 1000)
    .toString()

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Notice Preview</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-border gap-2 bg-transparent">
            <Printer className="h-4 w-4" />
            Print
          </Button>
          <Button variant="outline" size="sm" className="border-border gap-2 bg-transparent">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button variant="outline" size="sm" className="border-border gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Download PDF
          </Button>
        </div>
      </div>

      <Card className="bg-white text-gray-900 border-border">
        <CardContent className="p-8 font-serif">
          {/* Letterhead */}
          <div className="text-center border-b-2 border-gray-800 pb-4 mb-6">
            <h1 className="text-2xl font-bold tracking-wide">LEGAL NOTICE</h1>
            <p className="text-sm text-gray-600 mt-1">Sent via Registered Post A.D. / Speed Post / Email</p>
          </div>

          {/* Date and Reference */}
          <div className="flex justify-between mb-6">
            <div>
              <p className="text-sm">
                <strong>Ref No:</strong> LN/2025/
                {referenceNumber}
              </p>
            </div>
            <div>
              <p className="text-sm">
                <strong>Date:</strong> {currentDate}
              </p>
            </div>
          </div>

          {/* Recipient */}
          <div className="mb-6">
            <p className="font-semibold">To,</p>
            <p className="mt-1">{recipientName || "[Recipient Name]"}</p>
            <p className="whitespace-pre-wrap">{recipientAddress || "[Recipient Address]"}</p>
          </div>

          {/* Subject */}
          <div className="mb-6">
            <p>
              <strong>Subject:</strong> {subject || noticeTitle || "[Subject of the Notice]"}
            </p>
          </div>

          {/* Salutation */}
          <p className="mb-4">Dear Sir/Madam,</p>

          {/* Content Sections */}
          <div className="space-y-4">
            {sections.map((section, index) => (
              <div key={section.id}>
                {section.content ? (
                  <>
                    <p className="font-semibold mb-1">
                      {index + 1}. {section.title}
                    </p>
                    <p className="text-justify leading-relaxed pl-4">{section.content}</p>
                  </>
                ) : (
                  <p className="text-gray-400 italic">[{section.title} content will appear here]</p>
                )}
              </div>
            ))}
          </div>

          {/* Closing */}
          <div className="mt-8">
            <p className="mb-4">
              This notice is issued without prejudice to our client&apos;s rights and remedies under the law.
            </p>
            <p>Yours faithfully,</p>
            <div className="mt-8">
              <p className="font-semibold">_________________________</p>
              <p>Advocate</p>
              <p className="text-sm text-gray-600">[Law Firm Name]</p>
              <p className="text-sm text-gray-600">[Address]</p>
              <p className="text-sm text-gray-600">[Contact Details]</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
