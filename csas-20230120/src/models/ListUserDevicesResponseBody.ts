// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUserDevicesResponseBodyDevicesGraphicsAdapterInfo extends $dara.Model {
  /**
   * @remarks
   * The version number of the graphics adapter driver.
   * 
   * @example
   * 32.0.15.6603
   */
  driverVersion?: string;
  /**
   * @remarks
   * The GPU memory capacity or memory sharing mode of the graphics adapter. For example, 8 GB indicates a GPU memory capacity of 8 GB, shared indicates shared memory, and unified indicates unified memory.
   * 
   * @example
   * 8 GB
   */
  memory?: string;
  /**
   * @remarks
   * The model of the graphics adapter.
   * 
   * @example
   * NVIDIA GeForce RTX 4060 Laptop GPU
   */
  name?: string;
  /**
   * @remarks
   * The type of the graphics adapter. Valid values:
   * - **integrated**: Integrated graphics.
   * - **discrete**: Discrete graphics.
   * 
   * @example
   * discrete
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      driverVersion: 'DriverVersion',
      memory: 'Memory',
      name: 'Name',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      driverVersion: 'string',
      memory: 'string',
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListUserDevicesResponseBodyDevicesNetInterfaceInfo extends $dara.Model {
  /**
   * @remarks
   * The IPv4 address of the NIC.
   * 
   * @example
   * 192.168.XX.XX
   */
  IP?: string;
  /**
   * @remarks
   * The alias of the network interface in Windows.
   * 
   * @example
   * Ethernet
   */
  interfaceName?: string;
  /**
   * @remarks
   * Indicates whether the NIC is the primary NIC. A value of true indicates yes, and a value of false indicates no. If this field is not returned, it cannot be determined whether the NIC is the primary NIC.
   * 
   * @example
   * true
   */
  isPrimary?: boolean;
  /**
   * @remarks
   * The MAC address of the NIC.
   * 
   * @example
   * 00:16:XX:XX:7c:46
   */
  mac?: string;
  /**
   * @remarks
   * The model of the NIC in macOS or Linux.
   * 
   * @example
   * Intel Ethernet Controller I225-V
   */
  model?: string;
  /**
   * @remarks
   * The name of the NIC. Windows returns the device description of the NIC, while macOS and Linux return the network interface name.
   * 
   * @example
   * eth0
   */
  name?: string;
  /**
   * @remarks
   * The connection status of the NIC. Valid values:
   * - **connected**: connected
   * - **disconnected**: disconnected
   * 
   * @example
   * connected
   */
  status?: string;
  /**
   * @remarks
   * The type of the NIC. Valid values:
   * - **wired**: wired NIC
   * - **wifi**: wireless NIC
   * - **virtual**: virtual NIC
   * 
   * @example
   * wired
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      IP: 'IP',
      interfaceName: 'InterfaceName',
      isPrimary: 'IsPrimary',
      mac: 'Mac',
      model: 'Model',
      name: 'Name',
      status: 'Status',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      IP: 'string',
      interfaceName: 'string',
      isPrimary: 'boolean',
      mac: 'string',
      model: 'string',
      name: 'string',
      status: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListUserDevicesResponseBodyDevices extends $dara.Model {
  /**
   * @remarks
   * The client status. Valid values:
   * - **Online**: Online.
   * - **Offline**: Offline.
   * 
   * @example
   * Online
   */
  appStatus?: string;
  /**
   * @remarks
   * The client version.
   * 
   * @example
   * 2.2.0
   */
  appVersion?: string;
  /**
   * @remarks
   * The automatic logon status of the client.
   * 
   * @example
   * Enabled
   */
  autoLoginStatus?: string;
  /**
   * @remarks
   * The CPU model of the endpoint device.
   * 
   * @example
   * Apple M1
   */
  CPU?: string;
  /**
   * @remarks
   * The city to which the public IP address belongs.
   * 
   * @example
   * Hangzhou City
   */
  city?: string;
  /**
   * @remarks
   * The city in English.
   * 
   * @example
   * Beijing City
   */
  cityEn?: string;
  /**
   * @remarks
   * The city in Chinese.
   * 
   * @example
   * 北京市
   */
  cityZh?: string;
  /**
   * @remarks
   * The continent to which the public IP address belongs.
   * 
   * @example
   * Asia
   */
  continent?: string;
  /**
   * @remarks
   * The continent in English.
   * 
   * @example
   * Asia
   */
  continentEn?: string;
  /**
   * @remarks
   * The continent in Chinese.
   * 
   * @example
   * 亚洲
   */
  continentZh?: string;
  /**
   * @remarks
   * The country to which the public IP address belongs.
   * 
   * @example
   * China
   */
  country?: string;
  /**
   * @remarks
   * The country in English.
   * 
   * @example
   * China
   */
  countryEn?: string;
  /**
   * @remarks
   * The country in Chinese.
   * 
   * @example
   * 中国
   */
  countryZh?: string;
  /**
   * @remarks
   * The registration time of the endpoint device. Format: YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2023-07-17 18:46:55
   */
  createTime?: string;
  /**
   * @remarks
   * The department to which the user belongs.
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
   * The model of the endpoint device.
   * 
   * @example
   * MacBookPro17,1
   */
  deviceModel?: string;
  /**
   * @remarks
   * The status of the endpoint device. Valid values:
   * - **Online**: online
   * - **Offline**: offline
   * - **LongTermOffline**: long-term offline
   * - **Locked**: locked
   * - **Lost**: lost
   * - **Unbound**: unbound
   * 
   * @example
   * Online
   */
  deviceStatus?: string;
  /**
   * @remarks
   * The ID of the endpoint device.
   * 
   * @example
   * 36efa42d-2c32-c4dc-e3fc-8541e33a****
   */
  deviceTag?: string;
  /**
   * @remarks
   * The operating system type of the terminal device. Valid values:
   * - **Windows**: Windows.
   * - **macOS**: macOS.
   * - **Linux**: Linux.
   * - **Android**: Android.
   * - **iOS**: iOS.
   * - **Windows_Wuying**: WUYING Workspace.
   * 
   * @example
   * Windows
   */
  deviceType?: string;
  /**
   * @remarks
   * The operating system version of the endpoint device.
   * 
   * @example
   * 3.5.1
   */
  deviceVersion?: string;
  /**
   * @remarks
   * The disk model of the endpoint device.
   * 
   * @example
   * APPLE SSD AP0512Q Media
   */
  disk?: string;
  /**
   * @remarks
   * The disk encryption status of the user terminal device. Valid values: Unsupported (encryption is not supported), Unencrypted (not encrypted), Encrypting (encrypting), Encrypted (encrypted), and EncryptFailed (encryption failed). If the status is not reported, is null, or is unknown, Unencrypted is returned.
   * 
   * @example
   * Unsupported
   */
  diskEncryptStatus?: string;
  /**
   * @remarks
   * The reason why disk encryption failed or is not supported on the user terminal device. This reason is returned only when DiskEncryptStatus is Unsupported or EncryptFailed. For other statuses, an empty string is returned. Maximum length: 512 characters.
   * 
   * @example
   * The current operating system version does not support BitLocker
   */
  diskEncryptStatusReason?: string;
  /**
   * @remarks
   * The office data protection status. Valid values:
   * - **Enabled**: Enabled.
   * - **Disabled**: Disabled.
   * - **Unprovisioned**: Unprovisioned.
   * - **Unauthorized**: Unauthorized.
   * 
   * @example
   * Enabled
   */
  dlpStatus?: string;
  /**
   * @remarks
   * The anti-intrusion status. Valid values:
   * - **Enabled**: enabled
   * - **Disabled**: disabled
   * 
   * @example
   * Enabled
   */
  edrStatus?: string;
  /**
   * @remarks
   * The list of full department paths.
   */
  fullDepartment?: string[];
  /**
   * @remarks
   * The list of graphics adapters on the endpoint device. Each element represents a graphics adapter. This field may not be returned if graphics adapter information is not reported.
   */
  graphicsAdapterInfo?: ListUserDevicesResponseBodyDevicesGraphicsAdapterInfo[];
  /**
   * @remarks
   * The name of the endpoint device.
   * 
   * @example
   * win10-64bit
   */
  hostname?: string;
  /**
   * @remarks
   * The Internet access status. Valid values:
   * - **Enabled**: Enabled.
   * - **Disabled**: Disabled.
   * - **Unprovisioned**: Unprovisioned.
   * 
   * @example
   * Enabled
   */
  iaStatus?: string;
  /**
   * @remarks
   * The internal IP address of the terminal device.
   * 
   * @example
   * 192.168.XX.XX
   */
  innerIP?: string;
  /**
   * @remarks
   * Specifies whether the device is joined to an Active Directory (AD) domain.
   * 
   * @example
   * true
   */
  joinAdDomain?: boolean;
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
   * The IDs of the matched device groups.
   */
  matchDeviceGroupIds?: string[];
  /**
   * @remarks
   * The memory capacity of the endpoint device. Unit: GB.
   * 
   * @example
   * 16
   */
  memory?: string;
  /**
   * @remarks
   * The network access control status. Valid values:
   * - **Enabled**: Enabled.
   * - **Disabled**: Disabled.
   * - **Unprovisioned**: Unprovisioned.
   * 
   * @example
   * Enabled
   */
  nacStatus?: string;
  /**
   * @remarks
   * The list of NICs on the endpoint device.
   */
  netInterfaceInfo?: ListUserDevicesResponseBodyDevicesNetInterfaceInfo[];
  /**
   * @remarks
   * The internal network access status. Valid values:
   * - **Enabled**: Enabled.
   * - **Disabled**: Disabled.
   * - **Unprovisioned**: Unprovisioned.
   * 
   * @example
   * Enabled
   */
  paStatus?: string;
  /**
   * @remarks
   * The province to which the public IP address belongs.
   * 
   * @example
   * Zhejiang
   */
  province?: string;
  /**
   * @remarks
   * The province in English.
   * 
   * @example
   * Beijing
   */
  provinceEn?: string;
  /**
   * @remarks
   * The province in Chinese.
   * 
   * @example
   * 北京市
   */
  provinceZh?: string;
  /**
   * @remarks
   * The user ID.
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
   * The serial number of the baseboard.
   * 
   * @example
   * PJGGU00WBD****
   */
  snBaseBoard?: string;
  /**
   * @remarks
   * The serial number of the BIOS.
   * 
   * @example
   * 5CG003****
   */
  snBios?: string;
  /**
   * @remarks
   * The serial number of the hard disk.
   * 
   * @example
   * WD-WXR1A99A****
   */
  snDiskDrive?: string;
  /**
   * @remarks
   * The serial number of the processor.
   * 
   * @example
   * BFEBFBFF0008****
   */
  snProcessor?: string;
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
   * The logon IP address of the endpoint device.
   * 
   * @example
   * 11.49.XX.XX
   */
  srcIP?: string;
  /**
   * @remarks
   * The expiration time for temporarily disabling network access control, in UNIX timestamp format and measured in seconds. If temporary disablement is not configured, is enabled in advance, or has expired, 0 is returned.
   * 
   * @example
   * 0
   */
  tunnelDisabledUntil?: number;
  /**
   * @remarks
   * The network access control configuration status of the user terminal device. This field only reflects the configuration and cannot be used to determine the actual connection status of the client. Network access control applies only to Windows, macOS, and Linux clients, and does not affect mobile devices. Valid values:
   * - **Enabled**: Enabled. The terminal connects according to the original policy.
   * - **Disabled**: Temporarily disabled. It will be automatically enabled upon expiration.
   * 
   * @example
   * Enabled
   */
  tunnelStatus?: string;
  /**
   * @remarks
   * The last online time of the endpoint device. Format: YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2023-08-24 19:04:42
   */
  updateTime?: string;
  /**
   * @remarks
   * The username.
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
      appStatus: 'AppStatus',
      appVersion: 'AppVersion',
      autoLoginStatus: 'AutoLoginStatus',
      CPU: 'CPU',
      city: 'City',
      cityEn: 'CityEn',
      cityZh: 'CityZh',
      continent: 'Continent',
      continentEn: 'ContinentEn',
      continentZh: 'ContinentZh',
      country: 'Country',
      countryEn: 'CountryEn',
      countryZh: 'CountryZh',
      createTime: 'CreateTime',
      department: 'Department',
      deviceBelong: 'DeviceBelong',
      deviceModel: 'DeviceModel',
      deviceStatus: 'DeviceStatus',
      deviceTag: 'DeviceTag',
      deviceType: 'DeviceType',
      deviceVersion: 'DeviceVersion',
      disk: 'Disk',
      diskEncryptStatus: 'DiskEncryptStatus',
      diskEncryptStatusReason: 'DiskEncryptStatusReason',
      dlpStatus: 'DlpStatus',
      edrStatus: 'EdrStatus',
      fullDepartment: 'FullDepartment',
      graphicsAdapterInfo: 'GraphicsAdapterInfo',
      hostname: 'Hostname',
      iaStatus: 'IaStatus',
      innerIP: 'InnerIP',
      joinAdDomain: 'JoinAdDomain',
      mac: 'Mac',
      matchDeviceGroupIds: 'MatchDeviceGroupIds',
      memory: 'Memory',
      nacStatus: 'NacStatus',
      netInterfaceInfo: 'NetInterfaceInfo',
      paStatus: 'PaStatus',
      province: 'Province',
      provinceEn: 'ProvinceEn',
      provinceZh: 'ProvinceZh',
      saseUserId: 'SaseUserId',
      sharingStatus: 'SharingStatus',
      snBaseBoard: 'SnBaseBoard',
      snBios: 'SnBios',
      snDiskDrive: 'SnDiskDrive',
      snProcessor: 'SnProcessor',
      snSystem: 'SnSystem',
      srcIP: 'SrcIP',
      tunnelDisabledUntil: 'TunnelDisabledUntil',
      tunnelStatus: 'TunnelStatus',
      updateTime: 'UpdateTime',
      username: 'Username',
      workshop: 'Workshop',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appStatus: 'string',
      appVersion: 'string',
      autoLoginStatus: 'string',
      CPU: 'string',
      city: 'string',
      cityEn: 'string',
      cityZh: 'string',
      continent: 'string',
      continentEn: 'string',
      continentZh: 'string',
      country: 'string',
      countryEn: 'string',
      countryZh: 'string',
      createTime: 'string',
      department: 'string',
      deviceBelong: 'string',
      deviceModel: 'string',
      deviceStatus: 'string',
      deviceTag: 'string',
      deviceType: 'string',
      deviceVersion: 'string',
      disk: 'string',
      diskEncryptStatus: 'string',
      diskEncryptStatusReason: 'string',
      dlpStatus: 'string',
      edrStatus: 'string',
      fullDepartment: { 'type': 'array', 'itemType': 'string' },
      graphicsAdapterInfo: { 'type': 'array', 'itemType': ListUserDevicesResponseBodyDevicesGraphicsAdapterInfo },
      hostname: 'string',
      iaStatus: 'string',
      innerIP: 'string',
      joinAdDomain: 'boolean',
      mac: 'string',
      matchDeviceGroupIds: { 'type': 'array', 'itemType': 'string' },
      memory: 'string',
      nacStatus: 'string',
      netInterfaceInfo: { 'type': 'array', 'itemType': ListUserDevicesResponseBodyDevicesNetInterfaceInfo },
      paStatus: 'string',
      province: 'string',
      provinceEn: 'string',
      provinceZh: 'string',
      saseUserId: 'string',
      sharingStatus: 'boolean',
      snBaseBoard: 'string',
      snBios: 'string',
      snDiskDrive: 'string',
      snProcessor: 'string',
      snSystem: 'string',
      srcIP: 'string',
      tunnelDisabledUntil: 'number',
      tunnelStatus: 'string',
      updateTime: 'string',
      username: 'string',
      workshop: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.fullDepartment)) {
      $dara.Model.validateArray(this.fullDepartment);
    }
    if(Array.isArray(this.graphicsAdapterInfo)) {
      $dara.Model.validateArray(this.graphicsAdapterInfo);
    }
    if(Array.isArray(this.matchDeviceGroupIds)) {
      $dara.Model.validateArray(this.matchDeviceGroupIds);
    }
    if(Array.isArray(this.netInterfaceInfo)) {
      $dara.Model.validateArray(this.netInterfaceInfo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListUserDevicesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of endpoint devices.
   */
  devices?: ListUserDevicesResponseBodyDevices[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 5FEF5CFA-14CC-5DE5-BD1F-AFFE0996E71D
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of endpoint devices.
   * 
   * @example
   * 1
   */
  totalNum?: number;
  static names(): { [key: string]: string } {
    return {
      devices: 'Devices',
      requestId: 'RequestId',
      totalNum: 'TotalNum',
    };
  }

  static types(): { [key: string]: any } {
    return {
      devices: { 'type': 'array', 'itemType': ListUserDevicesResponseBodyDevices },
      requestId: 'string',
      totalNum: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.devices)) {
      $dara.Model.validateArray(this.devices);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

