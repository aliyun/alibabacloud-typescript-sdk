// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAgentInstanceConfigShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The ownership of the process-level configuration.
   * 
   * @example
   * {
   * 	"workspace": "test-workspace",
   * 	"service": "test-service"
   * }
   */
  attributesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      attributesShrink: 'attributes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

