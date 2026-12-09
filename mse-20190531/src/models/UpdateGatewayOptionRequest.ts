// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { GatewayOption } from "./GatewayOption";


export class UpdateGatewayOptionRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the response. Valid values:
   * 
   * - zh: Chinese.
   * 
   * - en: English.
   * 
   * @example
   * zh
   */
  acceptLanguage?: string;
  /**
   * @remarks
   * The gateway ID.
   * 
   * @example
   * 421
   */
  gatewayId?: number;
  /**
   * @remarks
   * The details of the gateway options.
   * 
   * - **TraceDetails**: the XTrace sampling description. Content: TraceEnabled specifies whether XTrace is enabled, and Sample specifies the sampling rate of XTrace.
   * 
   * - **LogConfigDetails**: the log delivery service description. Content: LogEnabled specifies whether log delivery to Simple Log Service (SLS) is enabled, ProjectName specifies the destination project for log delivery, and LogStoreName specifies the name of the Logstore.
   * 
   * - **EnableHardwareAcceleration**: specifies whether to enable hardware acceleration.
   * 
   * - **DisableHttp2Alpn**: specifies whether to disable the HTTP/2 protocol.
   * 
   * - **EnableWaf**: specifies whether to enable Web Application Firewall (WAF).
   * 
   * Note: When this parameter is provided, it must include both the TraceDetails and LogConfigDetails sub-objects. Sub-fields such as TraceDetails.TraceEnable are required. If they are missing, InvalidParameter is returned.
   */
  gatewayOption?: GatewayOption;
  /**
   * @remarks
   * The unique ID of the gateway.
   * 
   * @example
   * gw-83b0ddb569434f82b9fe8e4c60c4****
   */
  gatewayUniqueId?: string;
  static names(): { [key: string]: string } {
    return {
      acceptLanguage: 'AcceptLanguage',
      gatewayId: 'GatewayId',
      gatewayOption: 'GatewayOption',
      gatewayUniqueId: 'GatewayUniqueId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptLanguage: 'string',
      gatewayId: 'number',
      gatewayOption: GatewayOption,
      gatewayUniqueId: 'string',
    };
  }

  validate() {
    if(this.gatewayOption && typeof (this.gatewayOption as any).validate === 'function') {
      (this.gatewayOption as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

