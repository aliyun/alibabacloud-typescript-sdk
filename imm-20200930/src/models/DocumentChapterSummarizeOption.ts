// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DocumentChapterSummarizeOption extends $dara.Model {
  limit?: number;
  marker?: number;
  version?: string;
  static names(): { [key: string]: string } {
    return {
      limit: 'Limit',
      marker: 'Marker',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      limit: 'number',
      marker: 'number',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

