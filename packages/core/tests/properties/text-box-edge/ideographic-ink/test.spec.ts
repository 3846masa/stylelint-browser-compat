/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-box-edge'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-box-edge: ideographic-ink;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'types.text-edge.ideographic-ink',
        '"ideographic-ink" text edge',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/text-edge',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-box-edge: ideographic-ink;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.text-box-edge.ideographic-ink',
        '"ideographic-ink" value specified as text-box-edge',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-box-edge',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-box-edge: ideographic-ink;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'types.text-edge',
        'text edge value',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/text-edge',
      ),
    },
  ],
});
