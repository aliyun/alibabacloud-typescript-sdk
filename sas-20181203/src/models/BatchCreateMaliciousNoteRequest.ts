// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchCreateMaliciousNoteRequestImageMaliciousFileList extends $dara.Model {
  /**
   * @remarks
   * The ID of the alert. You can call the [DescribeSuspEvents](~~DescribeSuspEvents~~) operation to query the ID.
   * 
   * @example
   * 1
   */
  eventId?: number;
  /**
   * @remarks
   * The note.
   * 
   * @example
   * Malware sample
   */
  note?: string;
  static names(): { [key: string]: string } {
    return {
      eventId: 'EventId',
      note: 'Note',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventId: 'number',
      note: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchCreateMaliciousNoteRequest extends $dara.Model {
  /**
   * @remarks
   * The batch list.
   */
  imageMaliciousFileList?: BatchCreateMaliciousNoteRequestImageMaliciousFileList[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts. You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      imageMaliciousFileList: 'ImageMaliciousFileList',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageMaliciousFileList: { 'type': 'array', 'itemType': BatchCreateMaliciousNoteRequestImageMaliciousFileList },
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.imageMaliciousFileList)) {
      $dara.Model.validateArray(this.imageMaliciousFileList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

