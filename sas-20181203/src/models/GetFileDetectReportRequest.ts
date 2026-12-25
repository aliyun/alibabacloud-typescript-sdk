// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFileDetectReportRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the event associated with the detected file. You must specify at least one of the EventId and FileHash parameters.
   * 
   * @example
   * 81****
   */
  eventId?: number;
  /**
   * @remarks
   * The fields to query. You can specify multiple values separated by commas.
   * 
   * Valid values:
   * 
   * - **ThreatTypes**: the type of the threat intelligence event.
   * 
   * - **Intelligences**: the threat intelligence event.
   * 
   * - **ThreatLevel**: the threat intelligence level.
   * 
   * - **Basic**: the basic information of the report, such as the scan result.
   * 
   * - **Sandbox**: the detailed detection report of the cloud sandbox.
   * 
   * Note: The preceding values may not be accepted when SourceType is set to object_scan. Verify the available values by calling the operation without the Field parameter, or contact the product team to confirm the valid values.
   * 
   * @example
   * Basic,ThreatTypes,Intelligences,Sandbox
   */
  field?: string;
  /**
   * @remarks
   * The hash value of the file to be detected. You must specify at least one of the EventId and FileHash parameters.
   * 
   * @example
   * b63917332950e5d219d0737ffe31****
   */
  fileHash?: string;
  /**
   * @remarks
   * The language of the request and response. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The type of the data source. Valid values:
   * - **machine**: alerts for hosts.
   * - **object_scan**: alerts for file detection.
   * 
   * @example
   * object_scan
   */
  sourceType?: string;
  static names(): { [key: string]: string } {
    return {
      eventId: 'EventId',
      field: 'Field',
      fileHash: 'FileHash',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceType: 'SourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventId: 'number',
      field: 'string',
      fileHash: 'string',
      lang: 'string',
      resourceDirectoryAccountId: 'number',
      sourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

