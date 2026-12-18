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
        features: ['properties.text-align-last'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-align-last: match-parent;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.text-align-last.match-parent',
        '"match-parent" value specified as text-align-last',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align-last',
      ),
    },
  ],
});
