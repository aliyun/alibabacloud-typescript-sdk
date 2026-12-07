// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsInstanceInServiceListRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the instance. **Key** and **Value** must be both specified or both left empty. If both are specified, instances are filtered based on the tag. If neither is specified, all instances are queried.
   * 
   * - If this value is specified, it cannot be an empty string.
   * - The value can be up to 128 characters in length. It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
   * 
   * @example
   * CartService
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the resource. **Key** and **Value** must be both specified or both left empty. If both are specified, instances are filtered based on the tag. If neither is specified, all instances are queried.
   * 
   * - If this value is specified, it can be an empty string.
   * - The value can be up to 128 characters in length. It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
   * 
   * @example
   * SericeA
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsInstanceInServiceListRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to return resource statistics information, including the number of topics and the number of consumer groups in the instance.
   * 
   * @example
   * true
   */
  needResourceInfo?: boolean;
  /**
   * @remarks
   * The list of tags bound to the instances. The list can contain a maximum of 20 elements.
   */
  tag?: OnsInstanceInServiceListRequestTag[];
  static names(): { [key: string]: string } {
    return {
      needResourceInfo: 'NeedResourceInfo',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      needResourceInfo: 'boolean',
      tag: { 'type': 'array', 'itemType': OnsInstanceInServiceListRequestTag },
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

