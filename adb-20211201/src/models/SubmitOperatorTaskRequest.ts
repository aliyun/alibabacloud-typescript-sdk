// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitOperatorTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the database cluster, which is the AnalyticDB for MySQL Data Lakehouse Edition instance to which the online operator service belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp19aaaaaa****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The idempotency key. The value must be 1 to 128 characters in length. If this parameter is omitted, the server generates a random value. When the same key and identical request parameters are used, strict idempotent deduplication is applied. A resubmitted request directly returns the latest snapshot of the existing task without duplicate processing or billing. If the same key is used but the parameters are different, the IDEMPOTENCY_CONFLICT business error is returned.
   * 
   * @example
   * resize-20261222-0001
   */
  idempotencyKey?: string;
  /**
   * @remarks
   * The JSON string of the input item array. The array must contain 1 to 50 items. Undeclared fields are not accepted. Each item can optionally include id (unique within the batch, must match ^[a-zA-Z0-9_-]{1,64}$; if omitted, item_0, item_1, and so on are generated in input order), uri (a managed internal lake path or an authorized customer-owned oss:// path, 1 to 4,096 characters in length; or a customer-signed internal network HTTPS GET input URL that hits the allowed_http_hosts whitelist in pure tagging read-only mode), text (plain text input, up to 32,768 characters), payload (an operator-specific structured input object, up to 32 KB), and source_version (the ETag or VersionId lock of the source object, 1 to 256 characters). The total JSON size of inputs and parameters must not exceed 256 KB.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"uri":"oss://bucket/img/a.png"},{"id":"item_b","uri":"oss://bucket/img/b.png"}]
   */
  inputs?: string;
  /**
   * @remarks
   * The name of the operator. The value must be 1 to 64 characters in length. By default, the current cluster enables the resize_image and redact_image operators. The actual available operators are subject to the cluster version and the hot configuration whitelist. If the operator is not supported or enabled, the HTTP 200 business error OPERATOR_NOT_FOUND or OPERATOR_DISABLED is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * resize_image
   */
  operator?: string;
  /**
   * @remarks
   * The JSON string of the output configuration object. It only contains prefix (1 to 1,024 characters), which points to a managed internal lake or an authorized customer-owned oss:// non-root subdirectory prefix. Pointing to internal private directories is prohibited. This parameter is required for operators that need to write files. Otherwise, items that generate file artifacts will fail. It can be omitted for pure tagging read-only operators.
   * 
   * @example
   * {"prefix":"oss://bucket/mmkb-out/"}
   */
  output?: string;
  /**
   * @remarks
   * The JSON string of the operator-specific parameter object. The size must not exceed 32 KB. It is dynamically validated by mmops.online manifest.parameters_schema. If omitted, it is equivalent to an empty object. resize_image supports parameters such as width and output_format. redact_image supports targets, output_mode, and engine_profile. engine_profile only allows vlm and vlm_max. If the value is not in the allowed list of the operator or cluster, the ENGINE_PROFILE_FORBIDDEN business error is returned.
   * 
   * @example
   * {"width":150,"output_format":"png"}
   */
  parameters?: string;
  /**
   * @example
   * v1
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      idempotencyKey: 'IdempotencyKey',
      inputs: 'Inputs',
      operator: 'Operator',
      output: 'Output',
      parameters: 'Parameters',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      idempotencyKey: 'string',
      inputs: 'string',
      operator: 'string',
      output: 'string',
      parameters: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

