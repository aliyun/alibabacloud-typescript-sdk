// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TagResource extends $dara.Model {
  /**
   * @remarks
   * 资源 ID,即数据目录 ID
   * 
   * @example
   * clg-paimon-0424965be0c240acb4159688c9e2c4b6
   */
  resourceId?: string;
  /**
   * @remarks
   * 资源类型,固定为 CATALOGRESOURCE
   * 
   * @example
   * CATALOGRESOURCE
   */
  resourceType?: string;
  /**
   * @remarks
   * 标签键
   * 
   * @example
   * team
   */
  tagKey?: string;
  /**
   * @remarks
   * 标签值
   * 
   * @example
   * recommendation
   */
  tagValue?: string;
  static names(): { [key: string]: string } {
    return {
      resourceId: 'resourceId',
      resourceType: 'resourceType',
      tagKey: 'tagKey',
      tagValue: 'tagValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceId: 'string',
      resourceType: 'string',
      tagKey: 'string',
      tagValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

