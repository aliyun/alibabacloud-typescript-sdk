// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUserVpcRequest extends $dara.Model {
  /**
   * @remarks
   * The region.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  k8sRegionId?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      k8sRegionId: 'K8sRegionId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      k8sRegionId: 'string',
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

