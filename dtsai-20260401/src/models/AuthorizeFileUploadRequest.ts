// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AuthorizeFileUploadRequest extends $dara.Model {
  /**
   * @remarks
   * The source of the agent or client that initiates the call, such as codex, cursor, or openapi. The maximum length is 32 characters. This parameter is used only for statistics and does not participate in authentication, throttling, quotas, or billing.
   * 
   * @example
   * codex
   */
  agentName?: string;
  /**
   * @remarks
   * The number of OSS PostObject direct upload authorizations returned in the current request.
   * 
   * @example
   * 10
   */
  batchSize?: string;
  /**
   * @remarks
   * The format of the file to be uploaded.
   * 
   * @example
   * pdf
   */
  fileFormat?: string;
  /**
   * @remarks
   * The region ID, such as cn-beijing.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      agentName: 'AgentName',
      batchSize: 'BatchSize',
      fileFormat: 'FileFormat',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentName: 'string',
      batchSize: 'string',
      fileFormat: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

