// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class HandleSimilarMaliciousFilesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the target alert.
   * 
   * This parameter is required.
   * 
   * @example
   * 123
   */
  eventId?: number;
  /**
   * @remarks
   * The language of the request and response messages. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The handling action. Valid values:
   * - addWhitelist: Adds to the whitelist.
   * - offWhitelist: Removes from the whitelist.
   * - offline_handled: Handled offline.
   * - mark_mis_info: Submits as a false positive.
   * - ignore: Ignores the alert.
   * 
   * This parameter is required.
   * 
   * @example
   * ignore
   */
  operation?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source of the file. Valid values:
   * - agentless: Host detection.
   * - ecs_snapshot: User snapshot detection.
   * - ecs_image: Custom image detection.
   * 
   * @example
   * agentless
   */
  scanRange?: string;
  /**
   * @remarks
   * The scenario for batch processing. Valid values:
   * - same_file_md5: Same file MD5.
   * - default: Same alerting type. This is the default value.
   * 
   * @example
   * same_file_md5
   */
  scenario?: string;
  static names(): { [key: string]: string } {
    return {
      eventId: 'EventId',
      lang: 'Lang',
      operation: 'Operation',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scanRange: 'ScanRange',
      scenario: 'Scenario',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventId: 'number',
      lang: 'string',
      operation: 'string',
      resourceDirectoryAccountId: 'number',
      scanRange: 'string',
      scenario: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

