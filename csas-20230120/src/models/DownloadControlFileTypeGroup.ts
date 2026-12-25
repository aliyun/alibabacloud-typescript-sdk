// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DownloadControlFileType } from "./DownloadControlFileType";


export class DownloadControlFileTypeGroup extends $dara.Model {
  category?: string;
  count?: number;
  model?: DownloadControlFileType[];
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      count: 'Count',
      model: 'Model',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      count: 'number',
      model: { 'type': 'array', 'itemType': DownloadControlFileType },
    };
  }

  validate() {
    if(Array.isArray(this.model)) {
      $dara.Model.validateArray(this.model);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

