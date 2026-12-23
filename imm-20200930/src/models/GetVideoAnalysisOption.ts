// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVideoAnalysisOption extends $dara.Model {
  chapterSummary?: boolean;
  keyword?: boolean;
  PPT?: boolean;
  question?: boolean;
  summary?: boolean;
  transcript?: boolean;
  transcriptChapterSummary?: boolean;
  transcriptSummary?: boolean;
  static names(): { [key: string]: string } {
    return {
      chapterSummary: 'ChapterSummary',
      keyword: 'Keyword',
      PPT: 'PPT',
      question: 'Question',
      summary: 'Summary',
      transcript: 'Transcript',
      transcriptChapterSummary: 'TranscriptChapterSummary',
      transcriptSummary: 'TranscriptSummary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chapterSummary: 'boolean',
      keyword: 'boolean',
      PPT: 'boolean',
      question: 'boolean',
      summary: 'boolean',
      transcript: 'boolean',
      transcriptChapterSummary: 'boolean',
      transcriptSummary: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

