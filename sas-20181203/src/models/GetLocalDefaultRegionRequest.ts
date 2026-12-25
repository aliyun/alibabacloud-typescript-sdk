// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLocalDefaultRegionRequest extends $dara.Model {
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The cloud asset vendor. Valid values:
   * 
   * - **Tencent**: Tencent Cloud.
   * - **HUAWEICLOUD**: Huawei Cloud.
   * - **Azure**: Azure.
   * - **AWS**: AWS.
   * 
   * This parameter is required in practice. If this parameter is not specified, the API returns an HTTP 400 error (code: -101).
   * 
   * @example
   * Tencent
   */
  vendor?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      vendor: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

