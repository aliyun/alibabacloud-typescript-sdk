// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePortAutoCcStatusResponseBodyPortAutoCcStatus extends $dara.Model {
  /**
   * @remarks
   * The mode of AI-based intelligent protection. Valid values:
   * - **normal**: Normal.
   * - **loose**: Loose.
   * - **strict**: Strict.
   * 
   * @example
   * normal
   */
  mode?: string;
  /**
   * @remarks
   * The status of the AI-based intelligent protection switch. Valid values:
   * - **on**: Enabled.
   * - **off**: Disabled.
   * 
   * @example
   * on
   */
  switch?: string;
  /**
   * @remarks
   * The protection pattern for ports 80 and 443. Valid values:
   * - **normal**: Normal.
   * - **loose**: Loose.
   * - **strict**: Strict.
   * 
   * @example
   * normal
   */
  webMode?: string;
  /**
   * @remarks
   * The status of the protection switch for ports 80 and 443. Valid values:
   * - **on**: Enabled.
   * - **off**: Disabled.
   * 
   * @example
   * off
   */
  webSwitch?: string;
  static names(): { [key: string]: string } {
    return {
      mode: 'Mode',
      switch: 'Switch',
      webMode: 'WebMode',
      webSwitch: 'WebSwitch',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      switch: 'string',
      webMode: 'string',
      webSwitch: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePortAutoCcStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The configuration information of AI-based intelligent protection for non-website services.
   */
  portAutoCcStatus?: DescribePortAutoCcStatusResponseBodyPortAutoCcStatus[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * BC3C6403-F248-4125-B2C9-8733ED94EA85
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      portAutoCcStatus: 'PortAutoCcStatus',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      portAutoCcStatus: { 'type': 'array', 'itemType': DescribePortAutoCcStatusResponseBodyPortAutoCcStatus },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.portAutoCcStatus)) {
      $dara.Model.validateArray(this.portAutoCcStatus);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

