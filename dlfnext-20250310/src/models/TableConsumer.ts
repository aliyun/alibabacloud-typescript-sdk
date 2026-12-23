// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TableConsumer extends $dara.Model {
  consumerId?: string;
  lastModifiedTime?: number;
  nextSnapshot?: number;
  static names(): { [key: string]: string } {
    return {
      consumerId: 'consumerId',
      lastModifiedTime: 'lastModifiedTime',
      nextSnapshot: 'nextSnapshot',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumerId: 'string',
      lastModifiedTime: 'number',
      nextSnapshot: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

