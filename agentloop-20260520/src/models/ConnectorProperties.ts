// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConnectorProperties extends $dara.Model {
  channelType?: string;
  dryRunRequestBody?: string;
  maxRetries?: string;
  modelList?: string;
  network?: string;
  protocol?: string;
  qpsLimit?: string;
  region?: string;
  responseBodyPath?: string;
  securityGroupId?: string;
  timeoutMs?: string;
  vSwitchId?: string;
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      channelType: 'channelType',
      dryRunRequestBody: 'dryRunRequestBody',
      maxRetries: 'maxRetries',
      modelList: 'modelList',
      network: 'network',
      protocol: 'protocol',
      qpsLimit: 'qpsLimit',
      region: 'region',
      responseBodyPath: 'responseBodyPath',
      securityGroupId: 'securityGroupId',
      timeoutMs: 'timeoutMs',
      vSwitchId: 'vSwitchId',
      vpcId: 'vpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelType: 'string',
      dryRunRequestBody: 'string',
      maxRetries: 'string',
      modelList: 'string',
      network: 'string',
      protocol: 'string',
      qpsLimit: 'string',
      region: 'string',
      responseBodyPath: 'string',
      securityGroupId: 'string',
      timeoutMs: 'string',
      vSwitchId: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

