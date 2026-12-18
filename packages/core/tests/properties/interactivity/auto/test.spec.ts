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
        features: ['properties.interactivity'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          interactivity: auto;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.interactivity.auto',
        '"auto" value specified as interactivity',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interactivity',
      ),
    },
  ],
});
