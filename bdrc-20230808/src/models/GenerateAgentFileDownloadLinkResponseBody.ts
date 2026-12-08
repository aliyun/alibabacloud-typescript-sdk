// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateAgentFileDownloadLinkResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The temporary download URL of the file.
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GenerateAgentFileDownloadLinkResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: GenerateAgentFileDownloadLinkResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 700683DE-***-7DF9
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
      data: GenerateAgentFileDownloadLinkResponseBodyData,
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

