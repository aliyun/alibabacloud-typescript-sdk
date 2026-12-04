// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ValidateHcWarningsRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the check items. Separate multiple IDs with commas (,).
   * 
   * > You can call the [DescribeCheckWarningSummary](https://help.aliyun.com/document_detail/116179.html) operation to obtain the IDs of the check items.
   * Note: You must specify at least one of RiskIds and CheckIds. Otherwise, the API returns the HcIllegalParameter error.
   * 
   * @example
   * 695,234
   */
  checkIds?: string;
  /**
   * @remarks
   * The list of IDs of the risk items to be verified. Separate multiple IDs with commas (,).
   * > You can call the [DescribeCheckWarnings](~~DescribeCheckWarnings~~) operation to obtain the parameter value.
   * Note: You must specify at least one of RiskIds and CheckIds. Otherwise, the API returns the HcIllegalParameter error.
   * 
   * @example
   * 43
   */
  riskIds?: string;
  /**
   * @remarks
   * The status of the check items. Valid values:
   * 
   * - 1: Failed.
   * 
   * - 3: Passed.
   * 
   * - 5: Invalid.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The UUIDs of the servers to be verified. Separate multiple UUIDs with commas (,).
   * 
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain the UUIDs of the servers.
   * 
   * @example
   * 78645c8e-2e89-441b-8eb***,a9622a6b-adb5-4dd3-929e,0136460a-1cb5-44e8-****
   */
  uuids?: string;
  static names(): { [key: string]: string } {
    return {
      checkIds: 'CheckIds',
      riskIds: 'RiskIds',
      status: 'Status',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkIds: 'string',
      riskIds: 'string',
      status: 'number',
      uuids: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

