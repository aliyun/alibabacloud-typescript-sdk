// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Illustration extends $dara.Model {
  imageIndex?: number;
  imagePath?: string;
  normalizedBox?: number[];
  pageNumber?: number;
  text?: string;
  type?: string;
  static names(): { [key: string]: string } {
    return {
      imageIndex: 'ImageIndex',
      imagePath: 'ImagePath',
      normalizedBox: 'NormalizedBox',
      pageNumber: 'PageNumber',
      text: 'Text',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageIndex: 'number',
      imagePath: 'string',
      normalizedBox: { 'type': 'array', 'itemType': 'number' },
      pageNumber: 'number',
      text: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.normalizedBox)) {
      $dara.Model.validateArray(this.normalizedBox);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

