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
        features: ['properties.view-transition-name'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          view-transition-name: match-element;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'properties.view-transition-name.match-element',
        '"match-element" value specified as view-transition-name',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-transition-name',
      ),
    },
  ],
});
