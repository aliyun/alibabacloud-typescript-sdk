// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TestDataSourceConnectivityResponseBodyConnectivityDetailLogs extends $dara.Model {
  /**
   * @remarks
   * The code of the test item.
   * 
   * @example
   * validate_input_parameters
   */
  code?: string;
  /**
   * @remarks
   * The end time of the step. The value is a 13-digit number, such as 1730217604002.
   * 
   * @example
   * 1730217604002
   */
  endTime?: number;
  /**
   * @remarks
   * The name of the test step.
   * 
   * @example
   * Validate input parameters
   */
  message?: string;
  /**
   * @remarks
   * The start time of the step. The value is a 13-digit number, such as 1730217600001.
   * 
   * @example
   * 1730217600001
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      endTime: 'EndTime',
      message: 'Message',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      endTime: 'number',
      message: 'string',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TestDataSourceConnectivityResponseBodyConnectivity extends $dara.Model {
  /**
   * @remarks
   * The detailed description when the connectivity test fails. This message is not returned when the connectivity test succeeds.
   * 
   * @example
   * Failed to connect to the database
   */
  connectMessage?: string;
  /**
   * @remarks
   * The connectivity status after the test. Valid values:
   * - Connectable: The data source is reachable.
   * - ConfigError: The network is reachable, but the configuration is incorrect.
   * - Unreachable: The data source is unreachable.
   * - Unsupport: Other unsupported scenarios, such as the resource group being initialized.
   * 
   * @example
   * Connectable
   */
  connectState?: string;
  /**
   * @remarks
   * The detailed logs for each stage of the connectivity test.
   */
  detailLogs?: TestDataSourceConnectivityResponseBodyConnectivityDetailLogs[];
  static names(): { [key: string]: string } {
    return {
      connectMessage: 'ConnectMessage',
      connectState: 'ConnectState',
      detailLogs: 'DetailLogs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectMessage: 'string',
      connectState: 'string',
      detailLogs: { 'type': 'array', 'itemType': TestDataSourceConnectivityResponseBodyConnectivityDetailLogs },
    };
  }

  validate() {
    if(Array.isArray(this.detailLogs)) {
      $dara.Model.validateArray(this.detailLogs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TestDataSourceConnectivityResponseBody extends $dara.Model {
  /**
   * @remarks
   * The connectivity details.
   */
  connectivity?: TestDataSourceConnectivityResponseBodyConnectivity;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 4CDF7B72-020B-542A-8465-21CFFA81****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      connectivity: 'Connectivity',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectivity: TestDataSourceConnectivityResponseBodyConnectivity,
      requestId: 'string',
    };
  }

  validate() {
    if(this.connectivity && typeof (this.connectivity as any).validate === 'function') {
      (this.connectivity as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

