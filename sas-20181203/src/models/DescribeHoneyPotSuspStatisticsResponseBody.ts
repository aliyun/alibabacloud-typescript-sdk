// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeHoneyPotSuspStatisticsResponseBodySuspHoneyPotStatisticsResponse extends $dara.Model {
  /**
   * @example
   * 8793
   */
  count?: number;
  /**
   * @example
   * i-p0whhoba24wd28p8****
   */
  instanceId?: string;
  /**
   * @example
   * abc-launch-advisor
   */
  instanceName?: string;
  /**
   * @example
   * vpcInstanceId
   */
  type?: string;
  /**
   * @example
   * vpc-p0wwdsuutdyu1ygkt****
   */
  vpcId?: string;
  /**
   * @example
   * abc01
   */
  vpcName?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      type: 'Type',
      vpcId: 'VpcId',
      vpcName: 'VpcName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      instanceId: 'string',
      instanceName: 'string',
      type: 'string',
      vpcId: 'string',
      vpcName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeHoneyPotSuspStatisticsResponseBody extends $dara.Model {
  /**
   * @example
   * 9E3969FA-5ACC-4256-9FDE-BB6918CD0410
   */
  requestId?: string;
  suspHoneyPotStatisticsResponse?: DescribeHoneyPotSuspStatisticsResponseBodySuspHoneyPotStatisticsResponse[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      suspHoneyPotStatisticsResponse: 'SuspHoneyPotStatisticsResponse',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      suspHoneyPotStatisticsResponse: { 'type': 'array', 'itemType': DescribeHoneyPotSuspStatisticsResponseBodySuspHoneyPotStatisticsResponse },
    };
  }

  validate() {
    if(Array.isArray(this.suspHoneyPotStatisticsResponse)) {
      $dara.Model.validateArray(this.suspHoneyPotStatisticsResponse);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

