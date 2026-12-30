// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateKnowledgeFileTitleResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The file ID.
   * 
   * @example
   * 123
   */
  fileId?: string;
  /**
   * @remarks
   * The processing message or error description.
   * 
   * @example
   * The file title has been updated
   */
  message?: string;
  /**
   * @remarks
   * Indicates whether the title update is completed.
   */
  success?: boolean;
  /**
   * @remarks
   * The logical file title that takes effect after the update.
   * 
   * @example
   * Legend game delivery details
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      fileId: 'FileId',
      message: 'Message',
      success: 'Success',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileId: 'string',
      message: 'string',
      success: 'boolean',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateKnowledgeFileTitleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: UpdateKnowledgeFileTitleResponseBodyData;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 1AD222E9-E606-4A42-BF6D-8A4442913CEF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: UpdateKnowledgeFileTitleResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

