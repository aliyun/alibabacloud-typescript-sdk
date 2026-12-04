// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetJobLogViewRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  projectName?: string;
  region?: string;
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      projectName: 'projectName',
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      projectName: 'string',
      region: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

