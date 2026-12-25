// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { SyncNotifyTargetFromV1ResponseBody } from "./SyncNotifyTargetFromV1responseBody";


export class SyncNotifyTargetFromV1Response extends $dara.Model {
  headers?: { [key: string]: string };
  statusCode?: number;
  body?: SyncNotifyTargetFromV1ResponseBody;
  static names(): { [key: string]: string } {
    return {
      headers: 'headers',
      statusCode: 'statusCode',
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      statusCode: 'number',
      body: SyncNotifyTargetFromV1ResponseBody,
    };
  }

  validate() {
    if(this.headers) {
      $dara.Model.validateMap(this.headers);
    }
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

