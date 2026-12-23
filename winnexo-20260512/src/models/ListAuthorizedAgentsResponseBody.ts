// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAuthorizedAgentsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * 头像地址，未配置或有歧义时返回空字符串
   * 
   * @example
   * https://example.com/avatar.png
   */
  avatarUrl?: string;
  /**
   * @remarks
   * 展示名，缺失或有歧义时返回技术名
   * 
   * @example
   * 销售助手
   */
  displayName?: string;
  /**
   * @remarks
   * 数字员工技术名
   * 
   * @example
   * sales
   */
  operatingObjectName?: string;
  static names(): { [key: string]: string } {
    return {
      avatarUrl: 'avatarUrl',
      displayName: 'displayName',
      operatingObjectName: 'operatingObjectName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      avatarUrl: 'string',
      displayName: 'string',
      operatingObjectName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAuthorizedAgentsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The agent names.
   * 
   * @example
   * ["weather"]
   */
  agentNames?: string[];
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * 与 agentNames 同序的授权数字员工展示信息
   */
  items?: ListAuthorizedAgentsResponseBodyItems[];
  /**
   * @remarks
   * The status code description.
   * 
   * @example
   * ok
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      agentNames: 'agentNames',
      code: 'code',
      items: 'items',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentNames: { 'type': 'array', 'itemType': 'string' },
      code: 'string',
      items: { 'type': 'array', 'itemType': ListAuthorizedAgentsResponseBodyItems },
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.agentNames)) {
      $dara.Model.validateArray(this.agentNames);
    }
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

