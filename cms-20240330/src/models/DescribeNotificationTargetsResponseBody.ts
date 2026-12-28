// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNotificationTargetsResponseBodyTargetsChannels extends $dara.Model {
  /**
   * @remarks
   * The notification address of the channel. Email channels return email addresses, SMS and call channels return phone numbers, and webhook channels return webhook URLs.
   * 
   * @example
   * ops@example.com
   */
  address?: string;
  /**
   * @remarks
   * The type of the channel. The valid values are the same as the enum values of the `channelType` request parameter.
   * 
   * @example
   * EMAIL
   */
  channelType?: string;
  /**
   * @remarks
   * Indicates whether the channel address is verified. This field is returned only for email, SMS, and call channels. A value of `true` indicates that the address is verified. A value of `false` indicates that the address is not verified.
   */
  verified?: boolean;
  static names(): { [key: string]: string } {
    return {
      address: 'address',
      channelType: 'channelType',
      verified: 'verified',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      channelType: 'string',
      verified: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNotificationTargetsResponseBodyTargets extends $dara.Model {
  /**
   * @remarks
   * The list of notification channels returned in this query. If `channelType` is specified, only channels of that type are returned for each target.
   */
  channels?: DescribeNotificationTargetsResponseBodyTargetsChannels[];
  /**
   * @remarks
   * The identifier of the notification target. You can use this value to specify the receiving target when sending notifications.
   * 
   * @example
   * opscontact
   */
  identifier?: string;
  /**
   * @remarks
   * The display name of the notification target.
   * 
   * @example
   * Operations Duty
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      channels: 'channels',
      identifier: 'identifier',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channels: { 'type': 'array', 'itemType': DescribeNotificationTargetsResponseBodyTargetsChannels },
      identifier: 'string',
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.channels)) {
      $dara.Model.validateArray(this.channels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNotificationTargetsResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 81A7C20D-CED4-2B35-A518-6D7E92407483
   */
  requestId?: string;
  /**
   * @remarks
   * The list of notification targets returned in this query. Each target includes an identifier, a display name, and a list of channels.
   */
  targets?: DescribeNotificationTargetsResponseBodyTargets[];
  /**
   * @remarks
   * The number of notification targets returned in this request, which is equal to the number of elements in `targets`.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      targets: 'targets',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      targets: { 'type': 'array', 'itemType': DescribeNotificationTargetsResponseBodyTargets },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.targets)) {
      $dara.Model.validateArray(this.targets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

