// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ETLConfigurationSink } from "./EtlconfigurationSink";


export class ETLConfiguration extends $dara.Model {
  /**
   * @remarks
   * The AccessKey ID authorized to read the source Logstore. This parameter is required. Enter an empty string when you use role-based authorization.
   * 
   * @example
   * W1exxxxxxxxxiEv9QHtuwfkP
   * 
   * @deprecated
   */
  accessKeyId?: string;
  /**
   * @remarks
   * The AccessKey Secret authorized to read the source Logstore. This parameter is required. Enter an empty string when you use role-based authorization.
   * 
   * @example
   * xxxxxxxxxxx
   * 
   * @deprecated
   */
  accessKeySecret?: string;
  /**
   * @remarks
   * The start timestamp for data transformation, accurate to seconds. This parameter is required. Enter 0 to start consumption from the earliest log received in the source Logstore.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  fromTime?: number;
  /**
   * @remarks
   * The data transformation syntax type.
   * 
   * @example
   * SPL
   */
  lang?: string;
  /**
   * @remarks
   * The name of the source Logstore.
   * 
   * This parameter is required.
   * 
   * @example
   * test-logstore
   */
  logstore?: string;
  /**
   * @remarks
   * The advanced parameter settings.
   * 
   * @example
   * config.vpc.vpc_id.test1：vpc-uf6mskb0b****n9yj
   */
  parameters?: { [key: string]: any };
  /**
   * @remarks
   * The ARN of the role authorized to read the source Logstore.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ram::13234:role/logtarget
   */
  roleArn?: string;
  /**
   * @remarks
   * The transformation script.
   * 
   * This parameter is required.
   * 
   * @example
   * * | extend key=\"value\"
   */
  script?: string;
  /**
   * @remarks
   * The list of destinations for transformation results.
   * 
   * This parameter is required.
   */
  sinks?: ETLConfigurationSink[];
  /**
   * @remarks
   * The end timestamp for data transformation, accurate to seconds. This parameter is required. Enter 0 to continue consumption until it is manually stopped.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  toTime?: number;
  static names(): { [key: string]: string } {
    return {
      accessKeyId: 'accessKeyId',
      accessKeySecret: 'accessKeySecret',
      fromTime: 'fromTime',
      lang: 'lang',
      logstore: 'logstore',
      parameters: 'parameters',
      roleArn: 'roleArn',
      script: 'script',
      sinks: 'sinks',
      toTime: 'toTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessKeyId: 'string',
      accessKeySecret: 'string',
      fromTime: 'number',
      lang: 'string',
      logstore: 'string',
      parameters: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      roleArn: 'string',
      script: 'string',
      sinks: { 'type': 'array', 'itemType': ETLConfigurationSink },
      toTime: 'number',
    };
  }

  validate() {
    if(this.parameters) {
      $dara.Model.validateMap(this.parameters);
    }
    if(Array.isArray(this.sinks)) {
      $dara.Model.validateArray(this.sinks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

