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
        features: ['properties.font-variation-settings'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variation-settings: normal;
        }
      `,
      line: 2,
      column: 28,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.font-variation-settings.normal',
        '"normal" value specified as font-variation-settings',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variation-settings',
      ),
    },
  ],
});
