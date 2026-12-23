// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DocumentChapterSummarizeOption } from "./DocumentChapterSummarizeOption";


export class GetDocumentAnalysisOption extends $dara.Model {
  chapterSummary?: boolean;
  chapterSummaryOption?: DocumentChapterSummarizeOption;
  images?: boolean;
  keyword?: boolean;
  layouts?: boolean;
  narrator?: boolean;
  question?: boolean;
  summary?: boolean;
  static names(): { [key: string]: string } {
    return {
      chapterSummary: 'ChapterSummary',
      chapterSummaryOption: 'ChapterSummaryOption',
      images: 'Images',
      keyword: 'Keyword',
      layouts: 'Layouts',
      narrator: 'Narrator',
      question: 'Question',
      summary: 'Summary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chapterSummary: 'boolean',
      chapterSummaryOption: DocumentChapterSummarizeOption,
      images: 'boolean',
      keyword: 'boolean',
      layouts: 'boolean',
      narrator: 'boolean',
      question: 'boolean',
      summary: 'boolean',
    };
  }

  validate() {
    if(this.chapterSummaryOption && typeof (this.chapterSummaryOption as any).validate === 'function') {
      (this.chapterSummaryOption as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

