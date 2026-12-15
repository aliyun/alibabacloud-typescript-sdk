// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IngestProcessorConfiguration } from "./IngestProcessorConfiguration";


export class PutIngestProcessorRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration details of the write processor.
   * 
   * This parameter is required.
   */
  configuration?: IngestProcessorConfiguration;
  /**
   * @remarks
   * The description of the write processor.
   * 
   * @example
   * Extract fields from Nginx logs by using regular expressions
   */
  description?: string;
  /**
   * @remarks
   * The display name of the write processor.
   * 
   * This parameter is required.
   * 
   * @example
   * Nginx log parsing
   */
  displayName?: string;
  static names(): { [key: string]: string } {
    return {
      configuration: 'configuration',
      description: 'description',
      displayName: 'displayName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configuration: IngestProcessorConfiguration,
      description: 'string',
      displayName: 'string',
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

