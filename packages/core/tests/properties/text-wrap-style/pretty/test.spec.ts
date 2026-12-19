/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.text-wrap-style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-wrap-style: pretty;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.text-wrap-style.pretty',
        '"pretty" value specified as text-wrap-style',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap-style',
      ),
    },
  ],
});
