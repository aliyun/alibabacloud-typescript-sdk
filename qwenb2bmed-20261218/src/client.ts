// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import GatewayClient from '@alicloud/gateway-pop';
import OpenApi from '@alicloud/openapi-core';
import { OpenApiUtil, $OpenApiUtil }from '@alicloud/openapi-core';


import * as $_model from './models/model';
export * from './models/model';

export default class Client extends OpenApi {

  constructor(config: $OpenApiUtil.Config) {
    super(config);
    this._productId = "QwenB2BMed";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("qwenb2bmed", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
  }


  getEndpoint(productId: string, regionId: string, endpointRule: string, network: string, suffix: string, endpointMap: {[key: string ]: string}, endpoint: string): string {
    if (!$dara.isNull(endpoint)) {
      return endpoint;
    }

    if (!$dara.isNull(endpointMap) && !$dara.isNull(endpointMap[regionId])) {
      return endpointMap[regionId];
    }

    return OpenApiUtil.getEndpointRules(productId, regionId, endpointRule, network, suffix);
  }

  /**
   * Sends a query to the Qwen medical agent and retrieves the response.
   * 
   * @remarks
   * ## Request description
   * - This operation is designed for the Qwen Health agent and uses Alibaba Cloud OpenAPI authentication. Before calling this operation, you must activate the Qwen Health service through QwenB2BMed/OpenService.
   * - Non-streaming mode (responseStreaming: false) returns a complete JSON response, while streaming mode (responseStreaming: true) returns a Server-Sent Events (SSE) stream. Extended capabilities such as params.outputAudio are available only when activated for your account.
   * ## Medical scenario selection (params.directAgent)
   * - **med_qa (Medical Q&A)**: Supports plain text or image-text messages, multi-turn conversations, and the optional deepthink feature based on your authorization.
   * - **medical_report (Single-turn PDF health report interpretation)**: **Supports only single-turn PDF interpretation**. Use a **new sessionId** and submit only one user message. The content array must contain both a non-empty text block and at least one file_url block. The fileUrl object must contain only the url field, which specifies a URL ending with .pdf that is accessible during service processing and can include signature parameters. **Images, historical messages, or requests with only files and no questions are not supported. The deepthink parameter is ignored.**
   * ## Minimum request and independent response examples
   * > Note: The automatic examples in the portal aggregate fields for various scenarios. Follow the examples below. When audio output is enabled, non-streaming responses may contain both audioFrames and a top-level error. For streaming responses, if an audio frame with type="error" is received, treat the audio stream as failed. The example links use fictitious data.
   * Plain text request for medical Q&A (med_qa):
   * ```json
   * {
   *   "communication": { "appId": "my-app", "requestId": "med-qa-001", "sessionId": "med-qa-session-001", "historyOwner": "GATEWAY" },
   *   "data": { "messages": [{ "role": "user", "content": "What is the normal resting heart rate for adults?" }] },
   *   "params": { "directAgent": "med_qa", "responseStreaming": false }
   * }
   * ```
   * Single-turn PDF report interpretation request (medical_report. We recommend using a new sessionId with CLIENT and no history):
   * ```json
   * {
   *   "communication": { "appId": "my-app", "requestId": "med-report-001", "sessionId": "med-report-session-001", "historyOwner": "CLIENT" },
   *   "data": {
   *     "messages": [{
   *       "role": "user",
   *       "content": [
   *         { "type": "text", "text": "Please help me interpret the abnormal indicators in this health report." },
   *         { "type": "file_url", "fileUrl": { "url": "https://example.com/medical-report.pdf" } }
   *       ]
   *     }]
   *   },
   *   "params": { "directAgent": "medical_report", "responseStreaming": false }
   * }
   * ```
   * Successful non-streaming response (med_qa, HTTP 200):
   * ```json
   * {
   *   "communication": { "requestId": "med-qa-001", "sessionId": "med-qa-session-001", "responseId": 0 },
   *   "data": {
   *     "messages": [
   *       { "mimeType": "multi_load/iframe", "status": "complete", "content": "The normal resting heart rate for adults is typically 60 to 100 beats per minute.", "metaData": { "multiLoad": [] } }
   *     ]
   *   }
   * }
   * ```
   * Successful message snippet for report interpretation (the final frame of data.messages[] for medical_report. The placeholder corresponds to the card sourceSeq. Use content.display_list[].cdn_url to open the HTML report and preview_image_url to display the preview image. The three inner keys retain underscores):
   * ```json
   * {
   *   "mimeType": "multi_load/iframe",
   *   "status": "complete",
   *   "content": "The test report has been generated. [(claw_report_1)]",
   *   "metaData": {
   *     "multiLoad": [
   *       {
   *         "type": "claw_report",
   *         "sourceSeq": "claw_report_1",
   *         "content": {
   *           "display_list": [
   *             {
   *               "cdn_url": "https://cdn.example.com/report.html",
   *               "preview_image_url": "https://cdn.example.com/preview.png"
   *             }
   *           ]
   *         }
   *       }
   *     ]
   *   }
   * }
   * ```
   * SSE streaming response (use only the new snapshot to overwrite the same body):
   * ```text
   * data: {"data":{"messages":[{"mimeType":"multi_load/iframe","status":"processing","content":"The normal resting heart rate for adults"}]}}
   * event: complete
   * data: {"data":{"messages":[{"mimeType":"multi_load/iframe","status":"complete","content":"The normal resting heart rate for adults is typically 60 to 100 beats per minute."}]}}
   * ```
   * Failed response (such as HTTP 400):
   * ```json
   * {
   *   "error": { "code": "INVALID_REQUEST_ERROR", "message": "params.directAgent is required", "requestId": "med-qa-001" }
   * }
   * ```
   * ## Conversation history, report cards, and content block rules
   * - **Conversation history (applies only to med_qa. medical_report is a single-turn call)**:
   *   - **CLIENT**: The client maintains the conversation context. Submit the most recent N complete user/assistant Q&A pairs in chronological order in data.messages, and append the current user message (which is not counted in the history turns. assistant messages contain only plain text). The upper limit is subject to the current application configuration. If the limit is exceeded, remove the earliest complete Q&A pair.
   *   - **GATEWAY**: Submit only one user message for the current turn. The server manages and selects the most recent history based on the configuration. For follow-up conversations, keep historyOwner unchanged (switching it returns 409). Send requests serially for the same session.
   * - **Report card output**: The placeholder in the medical_report body (such as [(claw_report_1)]) corresponds to the claw_report card with the same sourceSeq in the final frame metaData.multiLoad[]. Retain the final frame, and display the HTML report by using content.display_list[].cdn_url and the PNG preview by using preview_image_url.
   * - **Streaming and audio**: The SSE body is typically a cumulative snapshot. Use only the new snapshot to overwrite the same body. Retain the displayed body when encountering progress, cards, audio, or empty completion events. Do not use messages[].status to determine completion. You must process the event: complete data before ending the stream. If event: error is received, treat it as a failure immediately.
   * - **Content block fields**:
   * | Field | Type | Applicable scenario | Description |
   * | --- | --- | --- | --- |
   * | content[].type | String | Required when content blocks are used | Set to text for text, image_url for images (only for med_qa), and file_url for PDFs (only for medical_report). |
   * | content[].text | String | Required when type=text | The text question. For medical_report, both non-empty text and file_url must be included. |
   * | content[].imageUrl | String / Object | Required when type=image_url | An HTTPS image URL or Base64 data URL accessible by the service. You can also pass {"url": "..."}. |
   * | content[].fileUrl | Object | Required when type=file_url | Contains only the url field. Specify a .pdf link accessible during service processing. |
   * ## Error code reference
   * Determine business failures based on error.code instead of matching the text in error.message. For Alibaba Cloud POP faults, check Code, Message, and the x-acs-request-id response header.
   * | HTTP status | Error code | Description and troubleshooting suggestions |
   * | --- | --- | --- |
   * | 400, 404, 413 | INVALID_REQUEST_ERROR | Check the field types, params.directAgent, request ID, and image/PDF formats and paths. If the body or media is too large, reduce the size before you commit. |
   * | 401 | AUTHENTICATION_ERROR | Authentication failed. Check your Alibaba Cloud AccessKey ID/AccessKey secret or STS credentials, request signature, UNIX timestamp, and nonce. |
   * | 403 | PERMISSION_ERROR | Check the service activation status, appId, med_qa/medical_report authorization, and session ownership. Make sure that the account is not disabled. |
   * | 403 | INVALID_REQUEST_ERROR | Check for missing or out-of-bounds parameters and content security moderation results. Correct the issues before resending. |
   * | 409 | INVALID_REQUEST_ERROR | Wait for the in-flight request of the same session to complete. Check historyOwner (which cannot be switched) and duplicate commit situations. |
   * | 429 | QUOTA_EXCEED_ERROR | Throttling or quota limit is triggered. Reduce the rate or concurrent requests, or check your quota. |
   * | 429, 500, 504 | SERVER_ERROR | The service is temporarily not active, processing failed, or a timeout occurred. Record communication.requestId and x-acs-request-id, confirm the status of the original request, rewind, and perform a backoff retry. If Retry-After is present, wait for the specified number of seconds. |
   * 
   * @param request - MedicalAgentChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MedicalAgentChatResponse
   */
  async *medicalAgentChatWithSSE(request: $_model.MedicalAgentChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.MedicalAgentChatResponse, any, unknown> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.communication)) {
      body["communication"] = request.communication;
    }

    if (!$dara.isNull(request.data)) {
      body["data"] = request.data;
    }

    if (!$dara.isNull(request.params)) {
      body["params"] = request.params;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MedicalAgentChat",
      version: "2026-12-18",
      protocol: "HTTPS",
      pathname: `/v1/api/medicalQa`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = JSON.parse(resp.event.data);
        yield $dara.cast<$_model.MedicalAgentChatResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.MedicalAgentChatResponse({}));
      }

    }
  }

  /**
   * Sends a query to the Qwen medical agent and retrieves the response.
   * 
   * @remarks
   * ## Request description
   * - This operation is designed for the Qwen Health agent and uses Alibaba Cloud OpenAPI authentication. Before calling this operation, you must activate the Qwen Health service through QwenB2BMed/OpenService.
   * - Non-streaming mode (responseStreaming: false) returns a complete JSON response, while streaming mode (responseStreaming: true) returns a Server-Sent Events (SSE) stream. Extended capabilities such as params.outputAudio are available only when activated for your account.
   * ## Medical scenario selection (params.directAgent)
   * - **med_qa (Medical Q&A)**: Supports plain text or image-text messages, multi-turn conversations, and the optional deepthink feature based on your authorization.
   * - **medical_report (Single-turn PDF health report interpretation)**: **Supports only single-turn PDF interpretation**. Use a **new sessionId** and submit only one user message. The content array must contain both a non-empty text block and at least one file_url block. The fileUrl object must contain only the url field, which specifies a URL ending with .pdf that is accessible during service processing and can include signature parameters. **Images, historical messages, or requests with only files and no questions are not supported. The deepthink parameter is ignored.**
   * ## Minimum request and independent response examples
   * > Note: The automatic examples in the portal aggregate fields for various scenarios. Follow the examples below. When audio output is enabled, non-streaming responses may contain both audioFrames and a top-level error. For streaming responses, if an audio frame with type="error" is received, treat the audio stream as failed. The example links use fictitious data.
   * Plain text request for medical Q&A (med_qa):
   * ```json
   * {
   *   "communication": { "appId": "my-app", "requestId": "med-qa-001", "sessionId": "med-qa-session-001", "historyOwner": "GATEWAY" },
   *   "data": { "messages": [{ "role": "user", "content": "What is the normal resting heart rate for adults?" }] },
   *   "params": { "directAgent": "med_qa", "responseStreaming": false }
   * }
   * ```
   * Single-turn PDF report interpretation request (medical_report. We recommend using a new sessionId with CLIENT and no history):
   * ```json
   * {
   *   "communication": { "appId": "my-app", "requestId": "med-report-001", "sessionId": "med-report-session-001", "historyOwner": "CLIENT" },
   *   "data": {
   *     "messages": [{
   *       "role": "user",
   *       "content": [
   *         { "type": "text", "text": "Please help me interpret the abnormal indicators in this health report." },
   *         { "type": "file_url", "fileUrl": { "url": "https://example.com/medical-report.pdf" } }
   *       ]
   *     }]
   *   },
   *   "params": { "directAgent": "medical_report", "responseStreaming": false }
   * }
   * ```
   * Successful non-streaming response (med_qa, HTTP 200):
   * ```json
   * {
   *   "communication": { "requestId": "med-qa-001", "sessionId": "med-qa-session-001", "responseId": 0 },
   *   "data": {
   *     "messages": [
   *       { "mimeType": "multi_load/iframe", "status": "complete", "content": "The normal resting heart rate for adults is typically 60 to 100 beats per minute.", "metaData": { "multiLoad": [] } }
   *     ]
   *   }
   * }
   * ```
   * Successful message snippet for report interpretation (the final frame of data.messages[] for medical_report. The placeholder corresponds to the card sourceSeq. Use content.display_list[].cdn_url to open the HTML report and preview_image_url to display the preview image. The three inner keys retain underscores):
   * ```json
   * {
   *   "mimeType": "multi_load/iframe",
   *   "status": "complete",
   *   "content": "The test report has been generated. [(claw_report_1)]",
   *   "metaData": {
   *     "multiLoad": [
   *       {
   *         "type": "claw_report",
   *         "sourceSeq": "claw_report_1",
   *         "content": {
   *           "display_list": [
   *             {
   *               "cdn_url": "https://cdn.example.com/report.html",
   *               "preview_image_url": "https://cdn.example.com/preview.png"
   *             }
   *           ]
   *         }
   *       }
   *     ]
   *   }
   * }
   * ```
   * SSE streaming response (use only the new snapshot to overwrite the same body):
   * ```text
   * data: {"data":{"messages":[{"mimeType":"multi_load/iframe","status":"processing","content":"The normal resting heart rate for adults"}]}}
   * event: complete
   * data: {"data":{"messages":[{"mimeType":"multi_load/iframe","status":"complete","content":"The normal resting heart rate for adults is typically 60 to 100 beats per minute."}]}}
   * ```
   * Failed response (such as HTTP 400):
   * ```json
   * {
   *   "error": { "code": "INVALID_REQUEST_ERROR", "message": "params.directAgent is required", "requestId": "med-qa-001" }
   * }
   * ```
   * ## Conversation history, report cards, and content block rules
   * - **Conversation history (applies only to med_qa. medical_report is a single-turn call)**:
   *   - **CLIENT**: The client maintains the conversation context. Submit the most recent N complete user/assistant Q&A pairs in chronological order in data.messages, and append the current user message (which is not counted in the history turns. assistant messages contain only plain text). The upper limit is subject to the current application configuration. If the limit is exceeded, remove the earliest complete Q&A pair.
   *   - **GATEWAY**: Submit only one user message for the current turn. The server manages and selects the most recent history based on the configuration. For follow-up conversations, keep historyOwner unchanged (switching it returns 409). Send requests serially for the same session.
   * - **Report card output**: The placeholder in the medical_report body (such as [(claw_report_1)]) corresponds to the claw_report card with the same sourceSeq in the final frame metaData.multiLoad[]. Retain the final frame, and display the HTML report by using content.display_list[].cdn_url and the PNG preview by using preview_image_url.
   * - **Streaming and audio**: The SSE body is typically a cumulative snapshot. Use only the new snapshot to overwrite the same body. Retain the displayed body when encountering progress, cards, audio, or empty completion events. Do not use messages[].status to determine completion. You must process the event: complete data before ending the stream. If event: error is received, treat it as a failure immediately.
   * - **Content block fields**:
   * | Field | Type | Applicable scenario | Description |
   * | --- | --- | --- | --- |
   * | content[].type | String | Required when content blocks are used | Set to text for text, image_url for images (only for med_qa), and file_url for PDFs (only for medical_report). |
   * | content[].text | String | Required when type=text | The text question. For medical_report, both non-empty text and file_url must be included. |
   * | content[].imageUrl | String / Object | Required when type=image_url | An HTTPS image URL or Base64 data URL accessible by the service. You can also pass {"url": "..."}. |
   * | content[].fileUrl | Object | Required when type=file_url | Contains only the url field. Specify a .pdf link accessible during service processing. |
   * ## Error code reference
   * Determine business failures based on error.code instead of matching the text in error.message. For Alibaba Cloud POP faults, check Code, Message, and the x-acs-request-id response header.
   * | HTTP status | Error code | Description and troubleshooting suggestions |
   * | --- | --- | --- |
   * | 400, 404, 413 | INVALID_REQUEST_ERROR | Check the field types, params.directAgent, request ID, and image/PDF formats and paths. If the body or media is too large, reduce the size before you commit. |
   * | 401 | AUTHENTICATION_ERROR | Authentication failed. Check your Alibaba Cloud AccessKey ID/AccessKey secret or STS credentials, request signature, UNIX timestamp, and nonce. |
   * | 403 | PERMISSION_ERROR | Check the service activation status, appId, med_qa/medical_report authorization, and session ownership. Make sure that the account is not disabled. |
   * | 403 | INVALID_REQUEST_ERROR | Check for missing or out-of-bounds parameters and content security moderation results. Correct the issues before resending. |
   * | 409 | INVALID_REQUEST_ERROR | Wait for the in-flight request of the same session to complete. Check historyOwner (which cannot be switched) and duplicate commit situations. |
   * | 429 | QUOTA_EXCEED_ERROR | Throttling or quota limit is triggered. Reduce the rate or concurrent requests, or check your quota. |
   * | 429, 500, 504 | SERVER_ERROR | The service is temporarily not active, processing failed, or a timeout occurred. Record communication.requestId and x-acs-request-id, confirm the status of the original request, rewind, and perform a backoff retry. If Retry-After is present, wait for the specified number of seconds. |
   * 
   * @param request - MedicalAgentChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MedicalAgentChatResponse
   */
  async medicalAgentChatWithOptions(request: $_model.MedicalAgentChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.MedicalAgentChatResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.communication)) {
      body["communication"] = request.communication;
    }

    if (!$dara.isNull(request.data)) {
      body["data"] = request.data;
    }

    if (!$dara.isNull(request.params)) {
      body["params"] = request.params;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MedicalAgentChat",
      version: "2026-12-18",
      protocol: "HTTPS",
      pathname: `/v1/api/medicalQa`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.MedicalAgentChatResponse>(await this.callApi(params, req, runtime), new $_model.MedicalAgentChatResponse({}));
  }

  /**
   * Sends a query to the Qwen medical agent and retrieves the response.
   * 
   * @remarks
   * ## Request description
   * - This operation is designed for the Qwen Health agent and uses Alibaba Cloud OpenAPI authentication. Before calling this operation, you must activate the Qwen Health service through QwenB2BMed/OpenService.
   * - Non-streaming mode (responseStreaming: false) returns a complete JSON response, while streaming mode (responseStreaming: true) returns a Server-Sent Events (SSE) stream. Extended capabilities such as params.outputAudio are available only when activated for your account.
   * ## Medical scenario selection (params.directAgent)
   * - **med_qa (Medical Q&A)**: Supports plain text or image-text messages, multi-turn conversations, and the optional deepthink feature based on your authorization.
   * - **medical_report (Single-turn PDF health report interpretation)**: **Supports only single-turn PDF interpretation**. Use a **new sessionId** and submit only one user message. The content array must contain both a non-empty text block and at least one file_url block. The fileUrl object must contain only the url field, which specifies a URL ending with .pdf that is accessible during service processing and can include signature parameters. **Images, historical messages, or requests with only files and no questions are not supported. The deepthink parameter is ignored.**
   * ## Minimum request and independent response examples
   * > Note: The automatic examples in the portal aggregate fields for various scenarios. Follow the examples below. When audio output is enabled, non-streaming responses may contain both audioFrames and a top-level error. For streaming responses, if an audio frame with type="error" is received, treat the audio stream as failed. The example links use fictitious data.
   * Plain text request for medical Q&A (med_qa):
   * ```json
   * {
   *   "communication": { "appId": "my-app", "requestId": "med-qa-001", "sessionId": "med-qa-session-001", "historyOwner": "GATEWAY" },
   *   "data": { "messages": [{ "role": "user", "content": "What is the normal resting heart rate for adults?" }] },
   *   "params": { "directAgent": "med_qa", "responseStreaming": false }
   * }
   * ```
   * Single-turn PDF report interpretation request (medical_report. We recommend using a new sessionId with CLIENT and no history):
   * ```json
   * {
   *   "communication": { "appId": "my-app", "requestId": "med-report-001", "sessionId": "med-report-session-001", "historyOwner": "CLIENT" },
   *   "data": {
   *     "messages": [{
   *       "role": "user",
   *       "content": [
   *         { "type": "text", "text": "Please help me interpret the abnormal indicators in this health report." },
   *         { "type": "file_url", "fileUrl": { "url": "https://example.com/medical-report.pdf" } }
   *       ]
   *     }]
   *   },
   *   "params": { "directAgent": "medical_report", "responseStreaming": false }
   * }
   * ```
   * Successful non-streaming response (med_qa, HTTP 200):
   * ```json
   * {
   *   "communication": { "requestId": "med-qa-001", "sessionId": "med-qa-session-001", "responseId": 0 },
   *   "data": {
   *     "messages": [
   *       { "mimeType": "multi_load/iframe", "status": "complete", "content": "The normal resting heart rate for adults is typically 60 to 100 beats per minute.", "metaData": { "multiLoad": [] } }
   *     ]
   *   }
   * }
   * ```
   * Successful message snippet for report interpretation (the final frame of data.messages[] for medical_report. The placeholder corresponds to the card sourceSeq. Use content.display_list[].cdn_url to open the HTML report and preview_image_url to display the preview image. The three inner keys retain underscores):
   * ```json
   * {
   *   "mimeType": "multi_load/iframe",
   *   "status": "complete",
   *   "content": "The test report has been generated. [(claw_report_1)]",
   *   "metaData": {
   *     "multiLoad": [
   *       {
   *         "type": "claw_report",
   *         "sourceSeq": "claw_report_1",
   *         "content": {
   *           "display_list": [
   *             {
   *               "cdn_url": "https://cdn.example.com/report.html",
   *               "preview_image_url": "https://cdn.example.com/preview.png"
   *             }
   *           ]
   *         }
   *       }
   *     ]
   *   }
   * }
   * ```
   * SSE streaming response (use only the new snapshot to overwrite the same body):
   * ```text
   * data: {"data":{"messages":[{"mimeType":"multi_load/iframe","status":"processing","content":"The normal resting heart rate for adults"}]}}
   * event: complete
   * data: {"data":{"messages":[{"mimeType":"multi_load/iframe","status":"complete","content":"The normal resting heart rate for adults is typically 60 to 100 beats per minute."}]}}
   * ```
   * Failed response (such as HTTP 400):
   * ```json
   * {
   *   "error": { "code": "INVALID_REQUEST_ERROR", "message": "params.directAgent is required", "requestId": "med-qa-001" }
   * }
   * ```
   * ## Conversation history, report cards, and content block rules
   * - **Conversation history (applies only to med_qa. medical_report is a single-turn call)**:
   *   - **CLIENT**: The client maintains the conversation context. Submit the most recent N complete user/assistant Q&A pairs in chronological order in data.messages, and append the current user message (which is not counted in the history turns. assistant messages contain only plain text). The upper limit is subject to the current application configuration. If the limit is exceeded, remove the earliest complete Q&A pair.
   *   - **GATEWAY**: Submit only one user message for the current turn. The server manages and selects the most recent history based on the configuration. For follow-up conversations, keep historyOwner unchanged (switching it returns 409). Send requests serially for the same session.
   * - **Report card output**: The placeholder in the medical_report body (such as [(claw_report_1)]) corresponds to the claw_report card with the same sourceSeq in the final frame metaData.multiLoad[]. Retain the final frame, and display the HTML report by using content.display_list[].cdn_url and the PNG preview by using preview_image_url.
   * - **Streaming and audio**: The SSE body is typically a cumulative snapshot. Use only the new snapshot to overwrite the same body. Retain the displayed body when encountering progress, cards, audio, or empty completion events. Do not use messages[].status to determine completion. You must process the event: complete data before ending the stream. If event: error is received, treat it as a failure immediately.
   * - **Content block fields**:
   * | Field | Type | Applicable scenario | Description |
   * | --- | --- | --- | --- |
   * | content[].type | String | Required when content blocks are used | Set to text for text, image_url for images (only for med_qa), and file_url for PDFs (only for medical_report). |
   * | content[].text | String | Required when type=text | The text question. For medical_report, both non-empty text and file_url must be included. |
   * | content[].imageUrl | String / Object | Required when type=image_url | An HTTPS image URL or Base64 data URL accessible by the service. You can also pass {"url": "..."}. |
   * | content[].fileUrl | Object | Required when type=file_url | Contains only the url field. Specify a .pdf link accessible during service processing. |
   * ## Error code reference
   * Determine business failures based on error.code instead of matching the text in error.message. For Alibaba Cloud POP faults, check Code, Message, and the x-acs-request-id response header.
   * | HTTP status | Error code | Description and troubleshooting suggestions |
   * | --- | --- | --- |
   * | 400, 404, 413 | INVALID_REQUEST_ERROR | Check the field types, params.directAgent, request ID, and image/PDF formats and paths. If the body or media is too large, reduce the size before you commit. |
   * | 401 | AUTHENTICATION_ERROR | Authentication failed. Check your Alibaba Cloud AccessKey ID/AccessKey secret or STS credentials, request signature, UNIX timestamp, and nonce. |
   * | 403 | PERMISSION_ERROR | Check the service activation status, appId, med_qa/medical_report authorization, and session ownership. Make sure that the account is not disabled. |
   * | 403 | INVALID_REQUEST_ERROR | Check for missing or out-of-bounds parameters and content security moderation results. Correct the issues before resending. |
   * | 409 | INVALID_REQUEST_ERROR | Wait for the in-flight request of the same session to complete. Check historyOwner (which cannot be switched) and duplicate commit situations. |
   * | 429 | QUOTA_EXCEED_ERROR | Throttling or quota limit is triggered. Reduce the rate or concurrent requests, or check your quota. |
   * | 429, 500, 504 | SERVER_ERROR | The service is temporarily not active, processing failed, or a timeout occurred. Record communication.requestId and x-acs-request-id, confirm the status of the original request, rewind, and perform a backoff retry. If Retry-After is present, wait for the specified number of seconds. |
   * 
   * @param request - MedicalAgentChatRequest
   * @returns MedicalAgentChatResponse
   */
  async medicalAgentChat(request: $_model.MedicalAgentChatRequest): Promise<$_model.MedicalAgentChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.medicalAgentChatWithOptions(request, headers, runtime);
  }

  /**
   * Performs inference using a specified medical model.
   * 
   * @remarks
   * ## Request instructions
   * - Directly invokes the Qwen healthcare large language model for text or image-text inference by using Alibaba Cloud OpenAPI authentication. Before you call this API, you must activate the Qwen healthcare service by using `QwenB2BMed / OpenService`.
   * - In non-streaming mode (`responseStreaming: false`), a complete JSON object is returned. In streaming mode (`responseStreaming: true`), a Server-Sent Events (SSE) event stream is returned. For the types and usage of each field in `params`, see Appendix A.
   * ## Model selection and parameter limits
   * - **`params.modelName` is required**: Specify the full name of a model activated for your account. Do not include leading or trailing spaces. The list of available models depends on your activation status or service support. Example values are not guaranteed to be activated by default for all accounts. **Do not specify `params.directAgent` at the same time.**
   * - **Model differences and parameter boundaries**: Capabilities vary across models. For example, `med_qwen4-vl-125` returns text responses and ignores the deep thinking switch. Do not directly apply the sampling, agent, or extension parameters of `Chat` to this API. Capabilities such as `outputAudio` depend on the services activated for your account.
   * ## Minimum request and standalone response examples
   * > Note: The automatic examples in the console summarize fields for various scenarios. Follow the examples below. When audio output is enabled, non-streaming responses may contain both `audioFrames` and a top-level `error`. For streaming responses, if an audio frame with `type="error"` is received, treat the audio stream as failed.
   * Minimum plain text inference request:
   * ```json
   * {
   *   "communication": { "appId": "my-app", "requestId": "med-model-001", "sessionId": "med-model-session-001", "historyOwner": "GATEWAY" },
   *   "data": { "messages": [{ "role": "user", "content": "What are the common causes of low hemoglobin in a complete blood count?" }] },
   *   "params": { "modelName": "med_qwen4-vl-125", "responseStreaming": false }
   * }
   * ```
   * Successful non-streaming response (HTTP `200`. For standard inference, focus only on the `content` in the body):
   * ```json
   * {
   *   "communication": { "requestId": "med-model-001", "sessionId": "med-model-session-001", "responseId": 0 },
   *   "data": {
   *     "messages": [
   *       { "mimeType": "multi_load/iframe", "status": "complete", "content": "Low hemoglobin is commonly seen in iron deficiency anemia, blood loss, or abnormal hematopoietic function. It is recommended to consult a doctor with the complete test report." }
   *     ]
   *   }
   * }
   * ```
   * SSE streaming response (only new snapshots are used to overwrite the same body text):
   * ```text
   * data: {"data":{"messages":[{"mimeType":"multi_load/iframe","status":"processing","content":"Low hemoglobin is commonly seen in"}]}}
   * event: complete
   * data: {"data":{"messages":[{"mimeType":"multi_load/iframe","status":"complete","content":"Low hemoglobin is commonly seen in conditions such as iron deficiency anemia."}]}}
   * ```
   * Failed response (such as HTTP `400`):
   * ```json
   * {
   *   "error": { "code": "INVALID_REQUEST_ERROR", "message": "params.modelName is required", "requestId": "med-model-001" }
   * }
   * ```
   * ## Conversation history, image-text content blocks, and streaming rules
   * - **System prompt (optional)**: Customizes the response style. You can pass at most one `system` message per request. It must be placed at the beginning of `data.messages` and only supports non-empty plain text, such as `{"role":"system","content":"Please answer point by point in plain language."}`. This message is not counted in the history turns. To reuse it, pass it in every turn.
   * - **Conversation history (`communication.historyOwner`)**: If set to `CLIENT`, the client submits the most recent N complete `user`/`assistant` Q&A pairs in chronological order in `data.messages`, and appends the current `user` message. The current `user` message is not counted in the history turns, and `assistant` messages must be plain text only. The upper limit depends on the current application configuration, and the earliest complete Q&A pair is removed if the limit is exceeded. If set to `GATEWAY`, except for the optional `system` message, only the current `user` message is passed. The server manages and selects the most recent history based on the configuration. To continue a conversation, keep `historyOwner` unchanged. Switching it returns `409`. Send requests for the same session serially.
   * - **Streaming and audio**: The SSE body is usually a cumulative snapshot, and only new snapshots are used to overwrite the same body text. The displayed body text is retained when progress, card, audio, or empty end events are encountered. Do not use `messages[].status` to determine the end. You must process the `event: complete` data before ending. If `event: error` is received, treat it as a failure immediately.
   * - **Image-text content blocks**: When image understanding is involved, you can change `data.messages[].content` to an array of content blocks. Images support HTTPS URLs accessible by the service or Base64 data URLs. `imageUrl` can be passed as a string or `{"url": "..."}`:
   * ```json
   * [
   *   { "type": "text", "text": "Please provide a brief explanation based on the lab report values." },
   *   { "type": "image_url", "imageUrl": { "url": "https://example.com/lab-result.png" } }
   * ]
   * ```
   * ## Error code reference
   * Determine business failures based on `error.code` instead of matching the text in `error.message`. For Alibaba Cloud POP faults, check `Code`, `Message`, and the `x-acs-request-id` response header.
   * | HTTP status | Error code | Description and troubleshooting suggestions |
   * | --- | --- | --- |
   * | 400, 404, 413 | `INVALID_REQUEST_ERROR` | Check the field types, `params.modelName` (do not pass `directAgent`), request ID, image encoding, and path. If the body or media is too large, reduce the size before committing. |
   * | 401 | `AUTHENTICATION_ERROR` | Authentication fault. Check your Alibaba Cloud AccessKey ID/AccessKey Secret or STS credentials, request signature, UNIX timestamp, and nonce. |
   * | 403 | `PERMISSION_ERROR` | Check the service activation status, `appId`, model authorization, and session ownership. Ensure that the account is not disabled. |
   * | 403 | `INVALID_REQUEST_ERROR` | Check for missing or out-of-bounds parameters and content moderation results. Correct the issues before resending. |
   * | 409 | `INVALID_REQUEST_ERROR` | Wait for the in-flight request of the same session to finish. Check `historyOwner` (cannot be switched) and duplicate commits. |
   * | 429 | `QUOTA_EXCEED_ERROR` | Throttling or quota limit triggered. Reduce the rate or concurrent requests, or check your quota. |
   * | 429, 500, 504 | `SERVER_ERROR` | The service is temporarily not active, processing failed, or a timeout occurred. Record `communication.requestId` and `x-acs-request-id`, confirm the status of the original request, rewind, and perform a backoff retry (if `Retry-After` is present, wait for the specified seconds). |
   * ## Appendix A: Model inference parameters (`params`)
   * Only `modelName` is required. Specify other parameters directly in `params` at the same level as `modelName`.
   * | Parameter | Type | Description |
   * | :--- | :--- | :--- |
   * | `modelName` | String | **Required**. Select one activated model for each request. For Plus, specify `med_qwen4-vl-125`. For Flash, specify `qwen3-vl-32-fec7xzpvec`. The model name is case-sensitive and cannot contain leading or trailing whitespace. Do not specify `params.directAgent`. |
   * | `responseStreaming` | Boolean | The response mode. `true` returns an SSE event stream, and `false` returns a complete JSON object. Explicit values take precedence. If omitted, you can select SSE by using the `Accept: text/event-stream` request header. |
   * | `outputAudio` | Boolean | Specifies whether to read the response aloud. Accounts with audio output activated can pass `true` to request audio. If `false` is passed or this parameter is omitted, no audio is returned. |
   * ### Optional generation parameters
   * The following parameters take effect only for the current request. Recommended values are provided for debugging reference. For the first four parameters, pass JSON numbers. The server ignores values with type errors or out-of-bounds values on an item-by-item basis. For `reasoningEffort`, pass a string.
   * | Parameter | Server-side range | Recommended value | Meaning and tuning impact |
   * | :--- | :--- | :--- | :--- |
   * | `temperature` | Finite number, ≥ 0 | `0.1` | Controls the randomness of sampling. A lower value favors high-probability candidates, but different responses may still be generated. |
   * | `topP` | (0, 1] | `0.9` | Retains candidate tokens whose cumulative probability reaches the threshold, sorted by probability in descending order. Lowering the threshold narrows the candidate range. |
   * | `repetitionPenalty` | (0, 2] | `1.02` | Adjusts the scores of appeared tokens proportionally. 1 means no penalty, and a value greater than 1 suppresses repetition. An excessively high value may affect the necessary reuse of medical terms. |
   * | `presencePenalty` | [-2, 2] | `0.0` | Applies a fixed score adjustment to appeared tokens, which does not accumulate with the number of occurrences. A positive value encourages new content, a negative value encourages reuse, and 0 is neutral. |
   * | `reasoningEffort` | `low`, `medium`, `xhigh` | `medium` | Controls the thinking intensity, which may affect the time consumed and generation length. Takes effect only when thinking is enabled for Flash. Passing this parameter alone does not enable thinking. `high` is an invalid value and is ignored by the server. |
   * 
   * @param request - MedicalModelInferenceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MedicalModelInferenceResponse
   */
  async *medicalModelInferenceWithSSE(request: $_model.MedicalModelInferenceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.MedicalModelInferenceResponse, any, unknown> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.communication)) {
      body["communication"] = request.communication;
    }

    if (!$dara.isNull(request.data)) {
      body["data"] = request.data;
    }

    if (!$dara.isNull(request.params)) {
      body["params"] = request.params;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MedicalModelInference",
      version: "2026-12-18",
      protocol: "HTTPS",
      pathname: `/v1/api/directModel`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = JSON.parse(resp.event.data);
        yield $dara.cast<$_model.MedicalModelInferenceResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.MedicalModelInferenceResponse({}));
      }

    }
  }

  /**
   * Performs inference using a specified medical model.
   * 
   * @remarks
   * ## Request instructions
   * - Directly invokes the Qwen healthcare large language model for text or image-text inference by using Alibaba Cloud OpenAPI authentication. Before you call this API, you must activate the Qwen healthcare service by using `QwenB2BMed / OpenService`.
   * - In non-streaming mode (`responseStreaming: false`), a complete JSON object is returned. In streaming mode (`responseStreaming: true`), a Server-Sent Events (SSE) event stream is returned. For the types and usage of each field in `params`, see Appendix A.
   * ## Model selection and parameter limits
   * - **`params.modelName` is required**: Specify the full name of a model activated for your account. Do not include leading or trailing spaces. The list of available models depends on your activation status or service support. Example values are not guaranteed to be activated by default for all accounts. **Do not specify `params.directAgent` at the same time.**
   * - **Model differences and parameter boundaries**: Capabilities vary across models. For example, `med_qwen4-vl-125` returns text responses and ignores the deep thinking switch. Do not directly apply the sampling, agent, or extension parameters of `Chat` to this API. Capabilities such as `outputAudio` depend on the services activated for your account.
   * ## Minimum request and standalone response examples
   * > Note: The automatic examples in the console summarize fields for various scenarios. Follow the examples below. When audio output is enabled, non-streaming responses may contain both `audioFrames` and a top-level `error`. For streaming responses, if an audio frame with `type="error"` is received, treat the audio stream as failed.
   * Minimum plain text inference request:
   * ```json
   * {
   *   "communication": { "appId": "my-app", "requestId": "med-model-001", "sessionId": "med-model-session-001", "historyOwner": "GATEWAY" },
   *   "data": { "messages": [{ "role": "user", "content": "What are the common causes of low hemoglobin in a complete blood count?" }] },
   *   "params": { "modelName": "med_qwen4-vl-125", "responseStreaming": false }
   * }
   * ```
   * Successful non-streaming response (HTTP `200`. For standard inference, focus only on the `content` in the body):
   * ```json
   * {
   *   "communication": { "requestId": "med-model-001", "sessionId": "med-model-session-001", "responseId": 0 },
   *   "data": {
   *     "messages": [
   *       { "mimeType": "multi_load/iframe", "status": "complete", "content": "Low hemoglobin is commonly seen in iron deficiency anemia, blood loss, or abnormal hematopoietic function. It is recommended to consult a doctor with the complete test report." }
   *     ]
   *   }
   * }
   * ```
   * SSE streaming response (only new snapshots are used to overwrite the same body text):
   * ```text
   * data: {"data":{"messages":[{"mimeType":"multi_load/iframe","status":"processing","content":"Low hemoglobin is commonly seen in"}]}}
   * event: complete
   * data: {"data":{"messages":[{"mimeType":"multi_load/iframe","status":"complete","content":"Low hemoglobin is commonly seen in conditions such as iron deficiency anemia."}]}}
   * ```
   * Failed response (such as HTTP `400`):
   * ```json
   * {
   *   "error": { "code": "INVALID_REQUEST_ERROR", "message": "params.modelName is required", "requestId": "med-model-001" }
   * }
   * ```
   * ## Conversation history, image-text content blocks, and streaming rules
   * - **System prompt (optional)**: Customizes the response style. You can pass at most one `system` message per request. It must be placed at the beginning of `data.messages` and only supports non-empty plain text, such as `{"role":"system","content":"Please answer point by point in plain language."}`. This message is not counted in the history turns. To reuse it, pass it in every turn.
   * - **Conversation history (`communication.historyOwner`)**: If set to `CLIENT`, the client submits the most recent N complete `user`/`assistant` Q&A pairs in chronological order in `data.messages`, and appends the current `user` message. The current `user` message is not counted in the history turns, and `assistant` messages must be plain text only. The upper limit depends on the current application configuration, and the earliest complete Q&A pair is removed if the limit is exceeded. If set to `GATEWAY`, except for the optional `system` message, only the current `user` message is passed. The server manages and selects the most recent history based on the configuration. To continue a conversation, keep `historyOwner` unchanged. Switching it returns `409`. Send requests for the same session serially.
   * - **Streaming and audio**: The SSE body is usually a cumulative snapshot, and only new snapshots are used to overwrite the same body text. The displayed body text is retained when progress, card, audio, or empty end events are encountered. Do not use `messages[].status` to determine the end. You must process the `event: complete` data before ending. If `event: error` is received, treat it as a failure immediately.
   * - **Image-text content blocks**: When image understanding is involved, you can change `data.messages[].content` to an array of content blocks. Images support HTTPS URLs accessible by the service or Base64 data URLs. `imageUrl` can be passed as a string or `{"url": "..."}`:
   * ```json
   * [
   *   { "type": "text", "text": "Please provide a brief explanation based on the lab report values." },
   *   { "type": "image_url", "imageUrl": { "url": "https://example.com/lab-result.png" } }
   * ]
   * ```
   * ## Error code reference
   * Determine business failures based on `error.code` instead of matching the text in `error.message`. For Alibaba Cloud POP faults, check `Code`, `Message`, and the `x-acs-request-id` response header.
   * | HTTP status | Error code | Description and troubleshooting suggestions |
   * | --- | --- | --- |
   * | 400, 404, 413 | `INVALID_REQUEST_ERROR` | Check the field types, `params.modelName` (do not pass `directAgent`), request ID, image encoding, and path. If the body or media is too large, reduce the size before committing. |
   * | 401 | `AUTHENTICATION_ERROR` | Authentication fault. Check your Alibaba Cloud AccessKey ID/AccessKey Secret or STS credentials, request signature, UNIX timestamp, and nonce. |
   * | 403 | `PERMISSION_ERROR` | Check the service activation status, `appId`, model authorization, and session ownership. Ensure that the account is not disabled. |
   * | 403 | `INVALID_REQUEST_ERROR` | Check for missing or out-of-bounds parameters and content moderation results. Correct the issues before resending. |
   * | 409 | `INVALID_REQUEST_ERROR` | Wait for the in-flight request of the same session to finish. Check `historyOwner` (cannot be switched) and duplicate commits. |
   * | 429 | `QUOTA_EXCEED_ERROR` | Throttling or quota limit triggered. Reduce the rate or concurrent requests, or check your quota. |
   * | 429, 500, 504 | `SERVER_ERROR` | The service is temporarily not active, processing failed, or a timeout occurred. Record `communication.requestId` and `x-acs-request-id`, confirm the status of the original request, rewind, and perform a backoff retry (if `Retry-After` is present, wait for the specified seconds). |
   * ## Appendix A: Model inference parameters (`params`)
   * Only `modelName` is required. Specify other parameters directly in `params` at the same level as `modelName`.
   * | Parameter | Type | Description |
   * | :--- | :--- | :--- |
   * | `modelName` | String | **Required**. Select one activated model for each request. For Plus, specify `med_qwen4-vl-125`. For Flash, specify `qwen3-vl-32-fec7xzpvec`. The model name is case-sensitive and cannot contain leading or trailing whitespace. Do not specify `params.directAgent`. |
   * | `responseStreaming` | Boolean | The response mode. `true` returns an SSE event stream, and `false` returns a complete JSON object. Explicit values take precedence. If omitted, you can select SSE by using the `Accept: text/event-stream` request header. |
   * | `outputAudio` | Boolean | Specifies whether to read the response aloud. Accounts with audio output activated can pass `true` to request audio. If `false` is passed or this parameter is omitted, no audio is returned. |
   * ### Optional generation parameters
   * The following parameters take effect only for the current request. Recommended values are provided for debugging reference. For the first four parameters, pass JSON numbers. The server ignores values with type errors or out-of-bounds values on an item-by-item basis. For `reasoningEffort`, pass a string.
   * | Parameter | Server-side range | Recommended value | Meaning and tuning impact |
   * | :--- | :--- | :--- | :--- |
   * | `temperature` | Finite number, ≥ 0 | `0.1` | Controls the randomness of sampling. A lower value favors high-probability candidates, but different responses may still be generated. |
   * | `topP` | (0, 1] | `0.9` | Retains candidate tokens whose cumulative probability reaches the threshold, sorted by probability in descending order. Lowering the threshold narrows the candidate range. |
   * | `repetitionPenalty` | (0, 2] | `1.02` | Adjusts the scores of appeared tokens proportionally. 1 means no penalty, and a value greater than 1 suppresses repetition. An excessively high value may affect the necessary reuse of medical terms. |
   * | `presencePenalty` | [-2, 2] | `0.0` | Applies a fixed score adjustment to appeared tokens, which does not accumulate with the number of occurrences. A positive value encourages new content, a negative value encourages reuse, and 0 is neutral. |
   * | `reasoningEffort` | `low`, `medium`, `xhigh` | `medium` | Controls the thinking intensity, which may affect the time consumed and generation length. Takes effect only when thinking is enabled for Flash. Passing this parameter alone does not enable thinking. `high` is an invalid value and is ignored by the server. |
   * 
   * @param request - MedicalModelInferenceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MedicalModelInferenceResponse
   */
  async medicalModelInferenceWithOptions(request: $_model.MedicalModelInferenceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.MedicalModelInferenceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.communication)) {
      body["communication"] = request.communication;
    }

    if (!$dara.isNull(request.data)) {
      body["data"] = request.data;
    }

    if (!$dara.isNull(request.params)) {
      body["params"] = request.params;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MedicalModelInference",
      version: "2026-12-18",
      protocol: "HTTPS",
      pathname: `/v1/api/directModel`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.MedicalModelInferenceResponse>(await this.callApi(params, req, runtime), new $_model.MedicalModelInferenceResponse({}));
  }

  /**
   * Performs inference using a specified medical model.
   * 
   * @remarks
   * ## Request instructions
   * - Directly invokes the Qwen healthcare large language model for text or image-text inference by using Alibaba Cloud OpenAPI authentication. Before you call this API, you must activate the Qwen healthcare service by using `QwenB2BMed / OpenService`.
   * - In non-streaming mode (`responseStreaming: false`), a complete JSON object is returned. In streaming mode (`responseStreaming: true`), a Server-Sent Events (SSE) event stream is returned. For the types and usage of each field in `params`, see Appendix A.
   * ## Model selection and parameter limits
   * - **`params.modelName` is required**: Specify the full name of a model activated for your account. Do not include leading or trailing spaces. The list of available models depends on your activation status or service support. Example values are not guaranteed to be activated by default for all accounts. **Do not specify `params.directAgent` at the same time.**
   * - **Model differences and parameter boundaries**: Capabilities vary across models. For example, `med_qwen4-vl-125` returns text responses and ignores the deep thinking switch. Do not directly apply the sampling, agent, or extension parameters of `Chat` to this API. Capabilities such as `outputAudio` depend on the services activated for your account.
   * ## Minimum request and standalone response examples
   * > Note: The automatic examples in the console summarize fields for various scenarios. Follow the examples below. When audio output is enabled, non-streaming responses may contain both `audioFrames` and a top-level `error`. For streaming responses, if an audio frame with `type="error"` is received, treat the audio stream as failed.
   * Minimum plain text inference request:
   * ```json
   * {
   *   "communication": { "appId": "my-app", "requestId": "med-model-001", "sessionId": "med-model-session-001", "historyOwner": "GATEWAY" },
   *   "data": { "messages": [{ "role": "user", "content": "What are the common causes of low hemoglobin in a complete blood count?" }] },
   *   "params": { "modelName": "med_qwen4-vl-125", "responseStreaming": false }
   * }
   * ```
   * Successful non-streaming response (HTTP `200`. For standard inference, focus only on the `content` in the body):
   * ```json
   * {
   *   "communication": { "requestId": "med-model-001", "sessionId": "med-model-session-001", "responseId": 0 },
   *   "data": {
   *     "messages": [
   *       { "mimeType": "multi_load/iframe", "status": "complete", "content": "Low hemoglobin is commonly seen in iron deficiency anemia, blood loss, or abnormal hematopoietic function. It is recommended to consult a doctor with the complete test report." }
   *     ]
   *   }
   * }
   * ```
   * SSE streaming response (only new snapshots are used to overwrite the same body text):
   * ```text
   * data: {"data":{"messages":[{"mimeType":"multi_load/iframe","status":"processing","content":"Low hemoglobin is commonly seen in"}]}}
   * event: complete
   * data: {"data":{"messages":[{"mimeType":"multi_load/iframe","status":"complete","content":"Low hemoglobin is commonly seen in conditions such as iron deficiency anemia."}]}}
   * ```
   * Failed response (such as HTTP `400`):
   * ```json
   * {
   *   "error": { "code": "INVALID_REQUEST_ERROR", "message": "params.modelName is required", "requestId": "med-model-001" }
   * }
   * ```
   * ## Conversation history, image-text content blocks, and streaming rules
   * - **System prompt (optional)**: Customizes the response style. You can pass at most one `system` message per request. It must be placed at the beginning of `data.messages` and only supports non-empty plain text, such as `{"role":"system","content":"Please answer point by point in plain language."}`. This message is not counted in the history turns. To reuse it, pass it in every turn.
   * - **Conversation history (`communication.historyOwner`)**: If set to `CLIENT`, the client submits the most recent N complete `user`/`assistant` Q&A pairs in chronological order in `data.messages`, and appends the current `user` message. The current `user` message is not counted in the history turns, and `assistant` messages must be plain text only. The upper limit depends on the current application configuration, and the earliest complete Q&A pair is removed if the limit is exceeded. If set to `GATEWAY`, except for the optional `system` message, only the current `user` message is passed. The server manages and selects the most recent history based on the configuration. To continue a conversation, keep `historyOwner` unchanged. Switching it returns `409`. Send requests for the same session serially.
   * - **Streaming and audio**: The SSE body is usually a cumulative snapshot, and only new snapshots are used to overwrite the same body text. The displayed body text is retained when progress, card, audio, or empty end events are encountered. Do not use `messages[].status` to determine the end. You must process the `event: complete` data before ending. If `event: error` is received, treat it as a failure immediately.
   * - **Image-text content blocks**: When image understanding is involved, you can change `data.messages[].content` to an array of content blocks. Images support HTTPS URLs accessible by the service or Base64 data URLs. `imageUrl` can be passed as a string or `{"url": "..."}`:
   * ```json
   * [
   *   { "type": "text", "text": "Please provide a brief explanation based on the lab report values." },
   *   { "type": "image_url", "imageUrl": { "url": "https://example.com/lab-result.png" } }
   * ]
   * ```
   * ## Error code reference
   * Determine business failures based on `error.code` instead of matching the text in `error.message`. For Alibaba Cloud POP faults, check `Code`, `Message`, and the `x-acs-request-id` response header.
   * | HTTP status | Error code | Description and troubleshooting suggestions |
   * | --- | --- | --- |
   * | 400, 404, 413 | `INVALID_REQUEST_ERROR` | Check the field types, `params.modelName` (do not pass `directAgent`), request ID, image encoding, and path. If the body or media is too large, reduce the size before committing. |
   * | 401 | `AUTHENTICATION_ERROR` | Authentication fault. Check your Alibaba Cloud AccessKey ID/AccessKey Secret or STS credentials, request signature, UNIX timestamp, and nonce. |
   * | 403 | `PERMISSION_ERROR` | Check the service activation status, `appId`, model authorization, and session ownership. Ensure that the account is not disabled. |
   * | 403 | `INVALID_REQUEST_ERROR` | Check for missing or out-of-bounds parameters and content moderation results. Correct the issues before resending. |
   * | 409 | `INVALID_REQUEST_ERROR` | Wait for the in-flight request of the same session to finish. Check `historyOwner` (cannot be switched) and duplicate commits. |
   * | 429 | `QUOTA_EXCEED_ERROR` | Throttling or quota limit triggered. Reduce the rate or concurrent requests, or check your quota. |
   * | 429, 500, 504 | `SERVER_ERROR` | The service is temporarily not active, processing failed, or a timeout occurred. Record `communication.requestId` and `x-acs-request-id`, confirm the status of the original request, rewind, and perform a backoff retry (if `Retry-After` is present, wait for the specified seconds). |
   * ## Appendix A: Model inference parameters (`params`)
   * Only `modelName` is required. Specify other parameters directly in `params` at the same level as `modelName`.
   * | Parameter | Type | Description |
   * | :--- | :--- | :--- |
   * | `modelName` | String | **Required**. Select one activated model for each request. For Plus, specify `med_qwen4-vl-125`. For Flash, specify `qwen3-vl-32-fec7xzpvec`. The model name is case-sensitive and cannot contain leading or trailing whitespace. Do not specify `params.directAgent`. |
   * | `responseStreaming` | Boolean | The response mode. `true` returns an SSE event stream, and `false` returns a complete JSON object. Explicit values take precedence. If omitted, you can select SSE by using the `Accept: text/event-stream` request header. |
   * | `outputAudio` | Boolean | Specifies whether to read the response aloud. Accounts with audio output activated can pass `true` to request audio. If `false` is passed or this parameter is omitted, no audio is returned. |
   * ### Optional generation parameters
   * The following parameters take effect only for the current request. Recommended values are provided for debugging reference. For the first four parameters, pass JSON numbers. The server ignores values with type errors or out-of-bounds values on an item-by-item basis. For `reasoningEffort`, pass a string.
   * | Parameter | Server-side range | Recommended value | Meaning and tuning impact |
   * | :--- | :--- | :--- | :--- |
   * | `temperature` | Finite number, ≥ 0 | `0.1` | Controls the randomness of sampling. A lower value favors high-probability candidates, but different responses may still be generated. |
   * | `topP` | (0, 1] | `0.9` | Retains candidate tokens whose cumulative probability reaches the threshold, sorted by probability in descending order. Lowering the threshold narrows the candidate range. |
   * | `repetitionPenalty` | (0, 2] | `1.02` | Adjusts the scores of appeared tokens proportionally. 1 means no penalty, and a value greater than 1 suppresses repetition. An excessively high value may affect the necessary reuse of medical terms. |
   * | `presencePenalty` | [-2, 2] | `0.0` | Applies a fixed score adjustment to appeared tokens, which does not accumulate with the number of occurrences. A positive value encourages new content, a negative value encourages reuse, and 0 is neutral. |
   * | `reasoningEffort` | `low`, `medium`, `xhigh` | `medium` | Controls the thinking intensity, which may affect the time consumed and generation length. Takes effect only when thinking is enabled for Flash. Passing this parameter alone does not enable thinking. `high` is an invalid value and is ignored by the server. |
   * 
   * @param request - MedicalModelInferenceRequest
   * @returns MedicalModelInferenceResponse
   */
  async medicalModelInference(request: $_model.MedicalModelInferenceRequest): Promise<$_model.MedicalModelInferenceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.medicalModelInferenceWithOptions(request, headers, runtime);
  }

  /**
   * Submits an activation request for the Qwen Health service for the current Alibaba Cloud account.
   * 
   * @remarks
   * ## Usage notes
   * - This API operation is used to apply for the activation of Qwen Health service for the current Alibaba Cloud account (**activated independently from the Internet-connected agent service**).
   * - Only Alibaba Cloud OpenAPI authentication (`qwenb2bmed:OpenService`) is required. It supports calls from the Alibaba Cloud account or authorized RAM users (**STS temporary roles are not supported**). The current version does not return additional service keys.
   * - The request body can be left empty or set to `{}` (when passing `{}`, include `Content-Type: application/json`). Do not include query parameters or extra fields. **Calling this API operation submits an activation application**.
   * - After activation takes effect: Call `MedicalAgentChat` for medical Q&A or single-turn PDF health check report interpretation, and call `MedicalModelInference` to directly invoke authorized medical large language models.
   * ## Response status, progress check, and independent response examples
   * > Note: Handle responses according to the following scenario examples. `orderId` and `spInstanceId` may be omitted depending on the status (`OPENING` does not necessarily include `spInstanceId`, and `ALREADY_OPENED` may only return `status`).
   * | Status value | Description and what to do next |
   * | --- | --- |
   * | `OPENING` | The activation application has been accepted and is being processed. The health product does not have an independent entitlement query API operation. After an acceptance record is generated, you can invoke this API operation again at intervals to check the progress (returns the original order if still processing, and returns `ALREADY_OPENED` after taking effect. Do not treat this as a side-effect-free query, and do not invoke the Internet-connected version `ManageAgentEntitlements`). |
   * | `ACTIVE` | The service is activated and takes effect. |
   * | `ALREADY_OPENED` | The current account has already completed the activation. No need to apply again. |
   * | `ORDER_UNKNOWN` | The order status is temporarily unknown. Verify the order or contact service support. Do not commit repeatedly in succession. |
   * | `REJECTED` | The activation application was not approved. Verify the account qualifications or contact service support. |
   * Accepted response (HTTP `200`):
   * ```json
   * {"status":"OPENING","orderId":"2000000000000001"}
   * ```
   * Activated response (HTTP `200`):
   * ```json
   * {"status":"ALREADY_OPENED"}
   * ```
   * Failed response (such as HTTP `400`. The associate ID field in the fault body is `error.request_id`. Judge by `error.code`. `message` is for illustration only):
   * ```json
   * {"error":{"code":"INVALID_REQUEST","message":"service activation failed","request_id":"open-med-001"}}
   * ```
   * ## Error codes
   * For business failures, read `error.code` and `error.message`. For troubleshooting, keep `error.request_id` and the response header `x-acs-request-id`.
   * | HTTP status | Error code | Description and handling suggestions |
   * | --- | --- | --- |
   * | 400 | `INVALID_REQUEST` | Keep the request body empty or `{}`. Do not pass extra fields, query parameters, or invalid JSON. |
   * | 403 | `NANTIANMEN_ACCOUNT_UNVERIFIED` | Account identity verification failed. Use the Alibaba Cloud account or an authorized RAM user (**STS temporary roles are not supported**), and ensure that you have the `qwenb2bmed:OpenService` permission. |
   * | 409 | `NANTIANMEN_ACCOUNT_ALREADY_BOUND` | The current account already has an associated activation record. Contact service support for verification. |
   * | 409 | `NANTIANMEN_ORDER_OWNERSHIP_CONFLICT` | The order conflicts with the ownership of the current account. Provide the order ID and `x-acs-request-id` to contact service support. |
   * | 409 | `NANTIANMEN_ORDER_MISMATCH` | The order information does not match. Keep the request ID and order ID to contact service support. |
   * | 413 | `PAYLOAD_TOO_LARGE` | The request body exceeds the size limit. Send an empty body or `{}`. |
   * | 415 | `UNSUPPORTED_MEDIA_TYPE` | `Content-Type` must be `application/json`. |
   * | 503 | `NANTIANMEN_ORDER_UNAVAILABLE` | The order status cannot be confirmed temporarily. Check again later. Do not submit applications repeatedly in succession. |
   * | 503 | `NANTIANMEN_OPEN_UNAVAILABLE` | The activation service is temporarily unavailable or busy with concurrent requests. Try again later. |
   * 
   * @param request - OpenServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OpenServiceResponse
   */
  async openServiceWithOptions(request: $_model.OpenServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.OpenServiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "OpenService",
      version: "2026-12-18",
      protocol: "HTTPS",
      pathname: `/v1/api/medical/openService`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.OpenServiceResponse>(await this.callApi(params, req, runtime), new $_model.OpenServiceResponse({}));
  }

  /**
   * Submits an activation request for the Qwen Health service for the current Alibaba Cloud account.
   * 
   * @remarks
   * ## Usage notes
   * - This API operation is used to apply for the activation of Qwen Health service for the current Alibaba Cloud account (**activated independently from the Internet-connected agent service**).
   * - Only Alibaba Cloud OpenAPI authentication (`qwenb2bmed:OpenService`) is required. It supports calls from the Alibaba Cloud account or authorized RAM users (**STS temporary roles are not supported**). The current version does not return additional service keys.
   * - The request body can be left empty or set to `{}` (when passing `{}`, include `Content-Type: application/json`). Do not include query parameters or extra fields. **Calling this API operation submits an activation application**.
   * - After activation takes effect: Call `MedicalAgentChat` for medical Q&A or single-turn PDF health check report interpretation, and call `MedicalModelInference` to directly invoke authorized medical large language models.
   * ## Response status, progress check, and independent response examples
   * > Note: Handle responses according to the following scenario examples. `orderId` and `spInstanceId` may be omitted depending on the status (`OPENING` does not necessarily include `spInstanceId`, and `ALREADY_OPENED` may only return `status`).
   * | Status value | Description and what to do next |
   * | --- | --- |
   * | `OPENING` | The activation application has been accepted and is being processed. The health product does not have an independent entitlement query API operation. After an acceptance record is generated, you can invoke this API operation again at intervals to check the progress (returns the original order if still processing, and returns `ALREADY_OPENED` after taking effect. Do not treat this as a side-effect-free query, and do not invoke the Internet-connected version `ManageAgentEntitlements`). |
   * | `ACTIVE` | The service is activated and takes effect. |
   * | `ALREADY_OPENED` | The current account has already completed the activation. No need to apply again. |
   * | `ORDER_UNKNOWN` | The order status is temporarily unknown. Verify the order or contact service support. Do not commit repeatedly in succession. |
   * | `REJECTED` | The activation application was not approved. Verify the account qualifications or contact service support. |
   * Accepted response (HTTP `200`):
   * ```json
   * {"status":"OPENING","orderId":"2000000000000001"}
   * ```
   * Activated response (HTTP `200`):
   * ```json
   * {"status":"ALREADY_OPENED"}
   * ```
   * Failed response (such as HTTP `400`. The associate ID field in the fault body is `error.request_id`. Judge by `error.code`. `message` is for illustration only):
   * ```json
   * {"error":{"code":"INVALID_REQUEST","message":"service activation failed","request_id":"open-med-001"}}
   * ```
   * ## Error codes
   * For business failures, read `error.code` and `error.message`. For troubleshooting, keep `error.request_id` and the response header `x-acs-request-id`.
   * | HTTP status | Error code | Description and handling suggestions |
   * | --- | --- | --- |
   * | 400 | `INVALID_REQUEST` | Keep the request body empty or `{}`. Do not pass extra fields, query parameters, or invalid JSON. |
   * | 403 | `NANTIANMEN_ACCOUNT_UNVERIFIED` | Account identity verification failed. Use the Alibaba Cloud account or an authorized RAM user (**STS temporary roles are not supported**), and ensure that you have the `qwenb2bmed:OpenService` permission. |
   * | 409 | `NANTIANMEN_ACCOUNT_ALREADY_BOUND` | The current account already has an associated activation record. Contact service support for verification. |
   * | 409 | `NANTIANMEN_ORDER_OWNERSHIP_CONFLICT` | The order conflicts with the ownership of the current account. Provide the order ID and `x-acs-request-id` to contact service support. |
   * | 409 | `NANTIANMEN_ORDER_MISMATCH` | The order information does not match. Keep the request ID and order ID to contact service support. |
   * | 413 | `PAYLOAD_TOO_LARGE` | The request body exceeds the size limit. Send an empty body or `{}`. |
   * | 415 | `UNSUPPORTED_MEDIA_TYPE` | `Content-Type` must be `application/json`. |
   * | 503 | `NANTIANMEN_ORDER_UNAVAILABLE` | The order status cannot be confirmed temporarily. Check again later. Do not submit applications repeatedly in succession. |
   * | 503 | `NANTIANMEN_OPEN_UNAVAILABLE` | The activation service is temporarily unavailable or busy with concurrent requests. Try again later. |
   * 
   * @param request - OpenServiceRequest
   * @returns OpenServiceResponse
   */
  async openService(request: $_model.OpenServiceRequest): Promise<$_model.OpenServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.openServiceWithOptions(request, headers, runtime);
  }

}
