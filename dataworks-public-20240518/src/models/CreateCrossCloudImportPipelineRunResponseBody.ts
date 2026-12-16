// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCrossCloudImportPipelineRunResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the import pipeline run in the destination workspace.
   * 
   * @example
   * d4ac6c7f-bd3a-42a9-8ed1-c17efa3ef656
   */
  importPipelineRunId?: string;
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
      importPipelineRunId: 'ImportPipelineRunId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      importPipelineRunId: 'string',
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

export class CreateCrossCloudImportPipelineRunResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business response.
   */
  data?: CreateCrossCloudImportPipelineRunResponseBodyData;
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
      data: CreateCrossCloudImportPipelineRunResponseBodyData,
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

