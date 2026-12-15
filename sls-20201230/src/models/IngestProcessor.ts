// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IngestProcessorConfiguration } from "./IngestProcessorConfiguration";


export class IngestProcessor extends $dara.Model {
  /**
   * @remarks
   * The configuration details of the bulk writer.
   * 
   * This parameter is required.
   */
  configuration?: IngestProcessorConfiguration;
  /**
   * @remarks
   * The time when the bulk writer was created.
   * 
   * @example
   * 1717171200
   */
  createTime?: number;
  /**
   * @remarks
   * The description of the bulk writer.
   * 
   * @example
   * Filter the content field
   */
  description?: string;
  /**
   * @remarks
   * The display name of the bulk writer.
   * 
   * This parameter is required.
   * 
   * @example
   * Field filtering processing
   */
  displayName?: string;
  /**
   * @remarks
   * The identifier of the bulk writer.
   * 
   * This parameter is required.
   * 
   * @example
   * ingest-processor-1
   */
  processorName?: string;
  /**
   * @remarks
   * The time when the bulk writer was last updated.
   * 
   * @example
   * 1717171200
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      configuration: 'configuration',
      createTime: 'createTime',
      description: 'description',
      displayName: 'displayName',
      processorName: 'processorName',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configuration: IngestProcessorConfiguration,
      createTime: 'number',
      description: 'string',
      displayName: 'string',
      processorName: 'string',
      updateTime: 'number',
    };
  }

  validate() {
    if(this.configuration && typeof (this.configuration as any).validate === 'function') {
      (this.configuration as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

