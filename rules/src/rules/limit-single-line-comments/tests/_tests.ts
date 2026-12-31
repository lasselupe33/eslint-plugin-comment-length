import { RuleTester } from "@typescript-eslint/rule-tester";

import { MessageIds } from "../../../const.message-ids";
import type { Options } from "../../../typings.options";
import { defaultOptions } from "../../../typings.options";
import { getCode } from "../../../utils/testing.get-code";
import { limitSingleLineCommentsRule } from "../rule";

const ruleTester = new RuleTester();

ruleTester.run("limit-single-line-comments", limitSingleLineCommentsRule, {
  valid: [
    getCode(__dirname, "valid.basic", defaultOptions),
    getCode(__dirname, "valid.backticks", defaultOptions),
    getCode(__dirname, "valid.semantic", defaultOptions),
    getCode(__dirname, "valid.same-line", defaultOptions),
    getCode(__dirname, "valid.exactly-80", defaultOptions),
    getCode(__dirname, "valid.comment-within-comment", defaultOptions),
    getCode(__dirname, "option.no-compact", [
      {
        ...defaultOptions[0],
        mode: "compact",
      },
    ] as const),
    getCode(__dirname, "option.code-within", [
      {
        ...defaultOptions[0],
        ignoreCommentsWithCode: true,
      },
    ] as const),
    getCode(__dirname, "option.no-urls", defaultOptions),
    getCode(__dirname, "option.compact", [
      {
        ...defaultOptions[0],
        mode: "compact-on-overflow",
      },
    ] as const),
    getCode(__dirname, "option.semantic", [
      {
        ...defaultOptions[0],
        semanticComments: ["my-custom-semantic"],
      } as Options,
    ] as const),
  ],
  invalid: [
    {
      name: "report overflow without reflowing indented examples",
      code: [
        "// Usage:",
        "//",
        "//   node scripts/verify.js data.json",
        "//   node scripts/verify.js data.json --details=first",
      ].join("\n"),
      options: [
        { ...defaultOptions[0], maxLength: 40, mode: "compact-on-overflow" },
      ],
      errors: [{ messageId: MessageIds.EXCEEDS_MAX_LENGTH }],
      output: null,
    },
    getCode(
      __dirname,
      "invalid.basic-overflow",
      defaultOptions,
      MessageIds.EXCEEDS_MAX_LENGTH,
    ),
    getCode(
      __dirname,
      "invalid.indentation",
      defaultOptions,
      MessageIds.EXCEEDS_MAX_LENGTH,
    ),
    getCode(
      __dirname,
      "option.max-length20",
      [
        {
          ...defaultOptions[0],
          maxLength: 20,
        },
      ] as const,
      MessageIds.EXCEEDS_MAX_LENGTH,
    ),
    getCode(
      __dirname,
      "option.code-within",
      [
        {
          ...defaultOptions[0],
          ignoreCommentsWithCode: false,
        },
      ] as const,
      MessageIds.EXCEEDS_MAX_LENGTH,
    ),
    getCode(
      __dirname,
      "option.no-urls",
      [
        {
          ...defaultOptions[0],
          ignoreUrls: false,
        },
      ] as const,
      MessageIds.EXCEEDS_MAX_LENGTH,
    ),
    getCode(
      __dirname,
      "option.compact",
      [
        {
          ...defaultOptions[0],
          mode: "compact",
        },
      ] as const,
      MessageIds.CAN_COMPACT,
    ),
    getCode(
      __dirname,
      "option.logical-wrap",
      [
        {
          ...defaultOptions[0],
          logicalWrap: true,
        },
      ] as const,
      MessageIds.EXCEEDS_MAX_LENGTH,
    ),
  ],
});
