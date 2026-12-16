// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryDeviceListResponseBodyDeviceListDeviceUnionIds extends $dara.Model {
  /**
   * @remarks
   * Organization ID
   * 
   * @example
   * 123456
   */
  organizationId?: string;
  /**
   * @remarks
   * UnionId
   * 
   * @example
   * cJwXrIut3zIgcKyCiS7aKMAiEiE
   */
  unionId?: string;
  static names(): { [key: string]: string } {
    return {
      organizationId: 'OrganizationId',
      unionId: 'UnionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      organizationId: 'string',
      unionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryDeviceListResponseBodyDeviceList extends $dara.Model {
  /**
   * @remarks
   * Device image URL
   * 
   * @example
   * https://XXXXXX
   */
  deviceIconUrl?: string;
  /**
   * @remarks
   * Device name
   * 
   * @example
   * CC10电池版
   */
  deviceName?: string;
  /**
   * @remarks
   * UUID
   * 
   * @example
   * jMR2********ojVJXk=
   */
  deviceOpenId?: string;
  /**
   * @remarks
   * List of device UnionId information
   */
  deviceUnionIds?: QueryDeviceListResponseBodyDeviceListDeviceUnionIds[];
  model?: string;
  /**
   * @remarks
   * Status: 1 for online, 0 for offline
   * 
   * @example
   * 1
   */
  online?: string;
  static names(): { [key: string]: string } {
    return {
      deviceIconUrl: 'DeviceIconUrl',
      deviceName: 'DeviceName',
      deviceOpenId: 'DeviceOpenId',
      deviceUnionIds: 'DeviceUnionIds',
      model: 'Model',
      online: 'Online',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deviceIconUrl: 'string',
      deviceName: 'string',
      deviceOpenId: 'string',
      deviceUnionIds: { 'type': 'array', 'itemType': QueryDeviceListResponseBodyDeviceListDeviceUnionIds },
      model: 'string',
      online: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.deviceUnionIds)) {
      $dara.Model.validateArray(this.deviceUnionIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryDeviceListResponseBody extends $dara.Model {
  /**
   * @remarks
   * Device List
   */
  deviceList?: QueryDeviceListResponseBodyDeviceList[];
  /**
   * @remarks
   * Entity key
   * 
   * @example
   * 125****0946
   */
  encodeKey?: string;
  /**
   * @remarks
   * Entity Type
   * 
   * @example
   * PROJECT_ID
   */
  encodeType?: string;
  /**
   * @remarks
   * Request ID
   * 
   * @example
   * 0EC7*726E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      deviceList: 'DeviceList',
      encodeKey: 'EncodeKey',
      encodeType: 'EncodeType',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deviceList: { 'type': 'array', 'itemType': QueryDeviceListResponseBodyDeviceList },
      encodeKey: 'string',
      encodeType: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.deviceList)) {
      $dara.Model.validateArray(this.deviceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

