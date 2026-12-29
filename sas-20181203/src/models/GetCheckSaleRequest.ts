// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCheckSaleRequest extends $dara.Model {
  /**
   * @remarks
   * The region of the Security Center instance. Valid values:
   * 
   * - **cn-hangzhou**: China
   * - **ap-southeast-1**: Global (excluding China)
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      regionId: 'RegionId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionId: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

