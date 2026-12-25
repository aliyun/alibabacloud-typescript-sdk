// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNotificationTargetsResponseBodyTargetsChannels extends $dara.Model {
  /**
   * @example
   * ops@example.com
   */
  address?: string;
  /**
   * @example
   * EMAIL
   */
  channelType?: string;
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
  channels?: DescribeNotificationTargetsResponseBodyTargetsChannels[];
  /**
   * @example
   * opscontact
   */
  identifier?: string;
  /**
   * @example
   * 运维值班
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
   * @example
   * 81A7C20D-CED4-2B35-A518-6D7E92407483
   */
  requestId?: string;
  targets?: DescribeNotificationTargetsResponseBodyTargets[];
  /**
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

