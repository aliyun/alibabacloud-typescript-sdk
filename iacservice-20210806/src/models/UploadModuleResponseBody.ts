// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadModuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0DDD8773-5756-5508-BE36-D03DE43E2450
   */
  requestId?: string;
  /**
   * @remarks
   * The published version ID. This parameter takes effect only when ResourceType is set to ModuleVersion.
   * 
   * @example
   * v1
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

