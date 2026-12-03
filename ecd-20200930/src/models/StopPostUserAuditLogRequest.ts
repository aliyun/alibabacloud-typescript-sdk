// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StopPostUserAuditLogRequest extends $dara.Model {
  /**
   * @remarks
   * The region ID of Simple Log Service (SLS) used for user audit log delivery.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  slsRegionId?: string;
  static names(): { [key: string]: string } {
    return {
      slsRegionId: 'SlsRegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      slsRegionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

