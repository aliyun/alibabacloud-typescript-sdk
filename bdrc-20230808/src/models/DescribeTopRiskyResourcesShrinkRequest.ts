// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTopRiskyResourcesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The resource category ID. Filters the computation results by the specified resource category. If this parameter is not specified, no filtering is applied. You can specify multiple resource category IDs separated by commas (,).
   * 
   * @example
   * rc-000***123
   */
  resourceCategoryId?: string;
  /**
   * @remarks
   * The list of resource owner IDs, used in cross-account unified management. Filters the computation results by the specified accounts. If this parameter is not specified, data of the current logon account is returned.
   */
  resourceOwnerIdsShrink?: string;
  /**
   * @remarks
   * The resource type.
   * 
   * @example
   * ACS::ECS::Instance
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      resourceCategoryId: 'ResourceCategoryId',
      resourceOwnerIdsShrink: 'ResourceOwnerIds',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceCategoryId: 'string',
      resourceOwnerIdsShrink: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

