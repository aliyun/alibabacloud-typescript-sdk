// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExecCrossCloudImportPipelineRunResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * req-cross-cloud
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ExecCrossCloudImportPipelineRunResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business response.
   */
  data?: ExecCrossCloudImportPipelineRunResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * req-cross-cloud
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the API request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ExecCrossCloudImportPipelineRunResponseBodyData,
      requestId: 'string',
      success: 'boolean',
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

