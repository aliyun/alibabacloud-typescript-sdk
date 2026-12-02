// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyCloudDrivePermissionRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the enterprise cloud disk.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou+cds-60911*****
   */
  cdsId?: string;
  /**
   * @remarks
   * The IDs of the terminal users who have only download permissions. These users can only download files from the enterprise cloud disk to on-premises devices and cannot upload files from on-premises devices to the enterprise cloud disk.
   */
  downloadEndUserIds?: string[];
  /**
   * @remarks
   * The IDs of the terminal users who have both upload and download permissions. These users can download files from the enterprise cloud disk to on-premises devices and upload files from on-premises devices to the enterprise cloud disk.
   */
  downloadUploadEndUserIds?: string[];
  /**
   * @remarks
   * The IDs of the terminal users who have neither upload nor download permissions. These users cannot download files from the enterprise cloud disk to on-premises devices or upload files from on-premises devices to the enterprise cloud disk.
   */
  noDownloadNoUploadEndUserIds?: string[];
  /**
   * @remarks
   * The region ID. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/196646.html) operation to query the regions supported by Elastic Desktop Service.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      cdsId: 'CdsId',
      downloadEndUserIds: 'DownloadEndUserIds',
      downloadUploadEndUserIds: 'DownloadUploadEndUserIds',
      noDownloadNoUploadEndUserIds: 'NoDownloadNoUploadEndUserIds',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cdsId: 'string',
      downloadEndUserIds: { 'type': 'array', 'itemType': 'string' },
      downloadUploadEndUserIds: { 'type': 'array', 'itemType': 'string' },
      noDownloadNoUploadEndUserIds: { 'type': 'array', 'itemType': 'string' },
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.downloadEndUserIds)) {
      $dara.Model.validateArray(this.downloadEndUserIds);
    }
    if(Array.isArray(this.downloadUploadEndUserIds)) {
      $dara.Model.validateArray(this.downloadUploadEndUserIds);
    }
    if(Array.isArray(this.noDownloadNoUploadEndUserIds)) {
      $dara.Model.validateArray(this.noDownloadNoUploadEndUserIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

