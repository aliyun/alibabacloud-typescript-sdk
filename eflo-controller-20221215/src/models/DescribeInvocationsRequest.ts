// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInvocationsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the encoding method for the CommandContent and Output fields in the returned data. Valid values:
   * - PlainText: Returns the original command content and output.
   * - Base64: Returns the Base64-encoded command content and output. This is the default value.
   * 
   * @example
   * PlainText
   */
  contentEncoding?: string;
  /**
   * @remarks
   * Specifies whether to return the output of the command execution in the result. Valid values:
   * - true: Returns the output. In this case, you must specify at least the InvokeId or InstanceId parameter.
   * - false: Does not return the output. This is the default value.
   * 
   * @example
   * true
   */
  includeOutput?: boolean;
  /**
   * @remarks
   * The invocation ID.
   * 
   * This parameter is required.
   * 
   * @example
   * t-cd03crwys0lrls0
   */
  invokeId?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * e01-cn-zvp2tgykr08
   */
  nodeId?: string;
  static names(): { [key: string]: string } {
    return {
      contentEncoding: 'ContentEncoding',
      includeOutput: 'IncludeOutput',
      invokeId: 'InvokeId',
      nodeId: 'NodeId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentEncoding: 'string',
      includeOutput: 'boolean',
      invokeId: 'string',
      nodeId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

