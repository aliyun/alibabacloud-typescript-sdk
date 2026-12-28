// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUserDevicesRequest extends $dara.Model {
  /**
   * @remarks
   * The client statuses.
   */
  appStatuses?: string[];
  /**
   * @remarks
   * The collection of client versions.
   */
  appVersions?: string[];
  /**
   * @remarks
   * Filters user terminal devices by auto-login status.
   */
  autoLoginStatuses?: string[];
  /**
   * @remarks
   * The page number of the current page displayed in a paging query. Valid values: 1 to 10000.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The department to which the user belongs. The name must be 1 to 128 characters in length, and can contain Chinese characters, uppercase and lowercase letters, digits, periods (.), commas (,), semicolons (;), hyphens (-), underscores (_), forward slashes (/), at signs (@), and spaces.
   * 
   * @example
   * Test Department
   */
  department?: string;
  /**
   * @remarks
   * The ownership of the terminal device. Valid values:
   * - **Personal**: Personal device.
   * - **Company**: Company device.
   * 
   * @example
   * Company
   */
  deviceBelong?: string;
  /**
   * @remarks
   * The ID of the device group.
   * 
   * @example
   * device-group-5191cf830a5e****
   */
  deviceGroupId?: string;
  /**
   * @remarks
   * The terminal device statuses.
   */
  deviceStatuses?: string[];
  /**
   * @remarks
   * The IDs of the terminal devices.
   */
  deviceTags?: string[];
  /**
   * @remarks
   * The operating system types of the terminal devices.
   */
  deviceTypes?: string[];
  /**
   * @remarks
   * Filters user terminal devices by disk encryption status. You can select multiple statuses, which are evaluated with an OR logical operator. If you select Unencrypted, the result includes user terminal devices that have not reported their disk encryption status.
   */
  diskEncryptStatuses?: string[];
  /**
   * @remarks
   * The office data protection statuses.
   */
  dlpStatuses?: string[];
  /**
   * @remarks
   * The name of the terminal device. The name must be 1 to 128 characters in length, and can contain Chinese characters, uppercase and lowercase letters, digits, periods (.), commas (,), semicolons (;), hyphens (-), underscores (_), forward slashes (/), at signs (@), and spaces. If you enter only an underscore (_), the system also queries all terminal devices whose names contain 4-byte UTF-8 characters.
   * 
   * @example
   * win10-64bit
   */
  hostname?: string;
  /**
   * @remarks
   * The Internet access statuses.
   */
  iaStatuses?: string[];
  /**
   * @remarks
   * The internal IP address of the terminal device.
   * 
   * @example
   * 192.168.XX.XX
   */
  innerIp?: string;
  /**
   * @remarks
   * The MAC address of the terminal device.
   * 
   * @example
   * 00:16:XX:XX:7c:46
   */
  mac?: string;
  /**
   * @remarks
   * The network access control statuses.
   */
  nacStatuses?: string[];
  /**
   * @remarks
   * The internal network access statuses.
   */
  paStatuses?: string[];
  /**
   * @remarks
   * The number of entries to return on each page in a paging query. Valid values: 1 to 500.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The user ID. You can obtain the value from the following operations:
   * - [GetUserDevice](~~GetUserDevice~~): Queries the details of a user terminal device.
   * - [ListUserDevices](~~ListUserDevices~~): Lists user terminal devices.
   * 
   * @example
   * su_e8f218fb171edd167c2ad917d21f53148bdefc510ca1f3c3cc0249d3643d****
   */
  saseUserId?: string;
  /**
   * @remarks
   * Specifies whether sharing is enabled for the device. Valid values:
   * - **true**: Sharing is enabled.
   * - **false**: Sharing is disabled.
   * 
   * @example
   * true
   */
  sharingStatus?: boolean;
  /**
   * @remarks
   * The BIOS system serial number.
   * 
   * @example
   * 5CG003****
   */
  snBios?: string;
  /**
   * @remarks
   * The system serial number.
   * 
   * @example
   * KVN9C9****
   */
  snSystem?: string;
  /**
   * @remarks
   * The sorting parameter. Valid values:
   * - **Username**: Sorts by Username in ascending order.
   * - **AppVersion**: Sorts by AppVersion in descending order.
   * - **UpdateTime**: Sorts by UpdateTime in descending order.
   * - **CreateTime**: Sorts by CreateTime in descending order.
   * 
   * @example
   * UpdateTime
   */
  sortBy?: string;
  /**
   * @remarks
   * Filters user terminal devices by network access control configuration status. You can specify up to two statuses, and each status can be specified only once. If you do not specify any status or specify both statuses, user terminal devices are not filtered by network access control status.
   */
  tunnelStatuses?: string[];
  /**
   * @remarks
   * The username. The name must be 1 to 128 characters in length, and can contain Chinese characters, uppercase and lowercase letters, digits, periods (.), underscores (_), hyphens (-), asterisks (*), at signs (@), and spaces.
   * 
   * @example
   * Mr. Wang
   */
  username?: string;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * @example
   * Test workspace
   */
  workshop?: string;
  static names(): { [key: string]: string } {
    return {
      appStatuses: 'AppStatuses',
      appVersions: 'AppVersions',
      autoLoginStatuses: 'AutoLoginStatuses',
      currentPage: 'CurrentPage',
      department: 'Department',
      deviceBelong: 'DeviceBelong',
      deviceGroupId: 'DeviceGroupId',
      deviceStatuses: 'DeviceStatuses',
      deviceTags: 'DeviceTags',
      deviceTypes: 'DeviceTypes',
      diskEncryptStatuses: 'DiskEncryptStatuses',
      dlpStatuses: 'DlpStatuses',
      hostname: 'Hostname',
      iaStatuses: 'IaStatuses',
      innerIp: 'InnerIp',
      mac: 'Mac',
      nacStatuses: 'NacStatuses',
      paStatuses: 'PaStatuses',
      pageSize: 'PageSize',
      saseUserId: 'SaseUserId',
      sharingStatus: 'SharingStatus',
      snBios: 'SnBios',
      snSystem: 'SnSystem',
      sortBy: 'SortBy',
      tunnelStatuses: 'TunnelStatuses',
      username: 'Username',
      workshop: 'Workshop',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appStatuses: { 'type': 'array', 'itemType': 'string' },
      appVersions: { 'type': 'array', 'itemType': 'string' },
      autoLoginStatuses: { 'type': 'array', 'itemType': 'string' },
      currentPage: 'number',
      department: 'string',
      deviceBelong: 'string',
      deviceGroupId: 'string',
      deviceStatuses: { 'type': 'array', 'itemType': 'string' },
      deviceTags: { 'type': 'array', 'itemType': 'string' },
      deviceTypes: { 'type': 'array', 'itemType': 'string' },
      diskEncryptStatuses: { 'type': 'array', 'itemType': 'string' },
      dlpStatuses: { 'type': 'array', 'itemType': 'string' },
      hostname: 'string',
      iaStatuses: { 'type': 'array', 'itemType': 'string' },
      innerIp: 'string',
      mac: 'string',
      nacStatuses: { 'type': 'array', 'itemType': 'string' },
      paStatuses: { 'type': 'array', 'itemType': 'string' },
      pageSize: 'number',
      saseUserId: 'string',
      sharingStatus: 'boolean',
      snBios: 'string',
      snSystem: 'string',
      sortBy: 'string',
      tunnelStatuses: { 'type': 'array', 'itemType': 'string' },
      username: 'string',
      workshop: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.appStatuses)) {
      $dara.Model.validateArray(this.appStatuses);
    }
    if(Array.isArray(this.appVersions)) {
      $dara.Model.validateArray(this.appVersions);
    }
    if(Array.isArray(this.autoLoginStatuses)) {
      $dara.Model.validateArray(this.autoLoginStatuses);
    }
    if(Array.isArray(this.deviceStatuses)) {
      $dara.Model.validateArray(this.deviceStatuses);
    }
    if(Array.isArray(this.deviceTags)) {
      $dara.Model.validateArray(this.deviceTags);
    }
    if(Array.isArray(this.deviceTypes)) {
      $dara.Model.validateArray(this.deviceTypes);
    }
    if(Array.isArray(this.diskEncryptStatuses)) {
      $dara.Model.validateArray(this.diskEncryptStatuses);
    }
    if(Array.isArray(this.dlpStatuses)) {
      $dara.Model.validateArray(this.dlpStatuses);
    }
    if(Array.isArray(this.iaStatuses)) {
      $dara.Model.validateArray(this.iaStatuses);
    }
    if(Array.isArray(this.nacStatuses)) {
      $dara.Model.validateArray(this.nacStatuses);
    }
    if(Array.isArray(this.paStatuses)) {
      $dara.Model.validateArray(this.paStatuses);
    }
    if(Array.isArray(this.tunnelStatuses)) {
      $dara.Model.validateArray(this.tunnelStatuses);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

