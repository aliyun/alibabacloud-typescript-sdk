// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSiteResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The site name.
   * 
   * @example
   * SH
   */
  name?: string;
  /**
   * @remarks
   * The region ID of the site.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * B30A844D-E4CF-5382-A0D4-3DE76A8AD2AE
   */
  requestId?: string;
  /**
   * @remarks
   * The site ID.
   * 
   * @example
   * si-000bzkmmlwh01trrecuw
   */
  siteId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  /**
   * @remarks
   * The site type.
   * 
   * @example
   * cloud
   */
  type?: string;
  /**
   * @remarks
   * The user security group ID.
   * 
   * @example
   * sg-bp1466glrmpqfsq4zpjs
   */
  userSecurityGroupId?: string;
  /**
   * @remarks
   * The VPC ID.
   * 
   * @example
   * vpc-bp1c3byhnaoj3u96sgk12
   */
  vpcId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-shanghai-l
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      name: 'Name',
      regionId: 'RegionId',
      requestId: 'RequestId',
      siteId: 'SiteId',
      success: 'Success',
      type: 'Type',
      userSecurityGroupId: 'UserSecurityGroupId',
      vpcId: 'VpcId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      name: 'string',
      regionId: 'string',
      requestId: 'string',
      siteId: 'string',
      success: 'boolean',
      type: 'string',
      userSecurityGroupId: 'string',
      vpcId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

